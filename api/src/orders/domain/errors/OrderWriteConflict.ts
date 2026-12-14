/**
 * Conflicto de concurrencia al persistir una orden.
 *
 * El adaptador lo emite cuando la condicion de existencia o de version de
 * DynamoDB no se cumple. El borde HTTP lo traduce a una respuesta 409 para
 * que el cliente vuelva a leer la orden antes de reintentar la escritura.
 */
export class OrderWriteConflict extends Error {
  readonly code = 'ORDER_WRITE_CONFLICT';
  readonly statusCode = 409;
  readonly status = 409;
  readonly orderId?: string;
  readonly expectedVersion?: number;

  constructor(...context: unknown[]) {
    const details = readConflictContext(context);
    super(buildConflictMessage(details));

    this.name = 'OrderWriteConflict';
    Object.setPrototypeOf(this, new.target.prototype);
    this.orderId = details.orderId;
    this.expectedVersion = details.expectedVersion;

    if (details.cause !== undefined) {
      this.cause = details.cause;
    }
  }
}

interface ConflictContext {
  readonly orderId?: string;
  readonly expectedVersion?: number;
  readonly message?: string;
  readonly cause?: unknown;
}

function readConflictContext(context: readonly unknown[]): ConflictContext {
  let orderId: string | undefined;
  let expectedVersion: number | undefined;
  let message: string | undefined;
  let cause: unknown;

  const consumeString = (value: string): void => {
    const normalized = value.trim();
    if (normalized.length === 0) {
      return;
    }

    const looksLikeMessage =
      /\s/.test(normalized) || /conflict|version|concurr|modified/i.test(normalized);

    if (looksLikeMessage && message === undefined) {
      message = normalized;
      return;
    }
    if (orderId === undefined) {
      orderId = normalized;
      return;
    }
    if (message === undefined) {
      message = normalized;
    }
  };

  for (const entry of context) {
    if (typeof entry === 'string') {
      consumeString(entry);
      continue;
    }

    if (typeof entry === 'number' && Number.isFinite(entry)) {
      if (expectedVersion === undefined) {
        expectedVersion = entry;
      }
      continue;
    }

    if (entry instanceof Error) {
      cause = entry;
      if (message === undefined && entry.message.trim().length > 0) {
        message = entry.message;
      }
      continue;
    }

    if (isRecord(entry)) {
      if (typeof entry.orderId === 'string' && entry.orderId.trim().length > 0) {
        orderId = entry.orderId.trim();
      }
      if (
        typeof entry.expectedVersion === 'number' &&
        Number.isFinite(entry.expectedVersion)
      ) {
        expectedVersion = entry.expectedVersion;
      }
      if (typeof entry.message === 'string' && entry.message.trim().length > 0) {
        message = entry.message.trim();
      }
      if (entry.cause !== undefined) {
        cause = entry.cause;
      }
    }
  }

  return { orderId, expectedVersion, message, cause };
}

function buildConflictMessage(context: ConflictContext): string {
  if (context.message !== undefined) {
    return context.message;
  }

  if (context.orderId !== undefined && context.expectedVersion !== undefined) {
    return (
      `Order "${context.orderId}" could not be written because expected version ` +
      `${context.expectedVersion} no longer matches the stored version.`
    );
  }

  if (context.orderId !== undefined) {
    return `Order "${context.orderId}" could not be written because it was modified concurrently.`;
  }

  return 'The order could not be written because it was modified concurrently.';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}