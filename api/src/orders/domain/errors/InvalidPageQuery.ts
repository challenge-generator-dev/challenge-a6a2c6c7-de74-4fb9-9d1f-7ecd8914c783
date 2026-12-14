/**
 * Error de una consulta de paginacion invalida.
 *
 * Se usa para rechazar tamanos de pagina fuera de rango y cursores que no
 * respetan el formato opaco. El borde HTTP lo presenta como un 400 sin
 * exponer detalles internos del indice.
 */
export class InvalidPageQuery extends Error {
  readonly code = 'INVALID_PAGE_QUERY';
  readonly statusCode = 400;
  readonly status = 400;
  readonly issues: readonly string[];
  readonly field?: string;

  constructor(...context: unknown[]) {
    const details = readPageQueryContext(context);
    super(buildPageQueryMessage(details));

    this.name = 'InvalidPageQuery';
    Object.setPrototypeOf(this, new.target.prototype);
    this.issues = details.issues;
    this.field = details.field;

    if (details.cause !== undefined) {
      this.cause = details.cause;
    }
  }
}

interface PageQueryErrorContext {
  readonly message?: string;
  readonly issues: readonly string[];
  readonly field?: string;
  readonly cause?: unknown;
}

function readPageQueryContext(context: readonly unknown[]): PageQueryErrorContext {
  const textParts: string[] = [];
  const issues: string[] = [];
  let field: string | undefined;
  let cause: unknown;

  for (const entry of context) {
    if (typeof entry === 'string') {
      const normalized = entry.trim();
      if (normalized.length > 0) {
        textParts.push(normalized);
      }
      continue;
    }

    if (typeof entry === 'number' && Number.isFinite(entry)) {
      textParts.push(String(entry));
      continue;
    }

    if (Array.isArray(entry)) {
      for (const item of entry) {
        if (typeof item === 'string' && item.trim().length > 0) {
          issues.push(item.trim());
        }
      }
      continue;
    }

    if (entry instanceof Error) {
      cause = entry;
      if (entry.message.trim().length > 0) {
        issues.push(entry.message.trim());
      }
      continue;
    }

    if (isRecord(entry)) {
      if (typeof entry.field === 'string' && entry.field.trim().length > 0) {
        field = entry.field.trim();
      }
      if (typeof entry.message === 'string' && entry.message.trim().length > 0) {
        textParts.push(entry.message.trim());
      }
      if (Array.isArray(entry.issues)) {
        for (const item of entry.issues) {
          if (typeof item === 'string' && item.trim().length > 0) {
            issues.push(item.trim());
          }
        }
      }
      if (entry.cause !== undefined) {
        cause = entry.cause;
      }
    }
  }

  let message: string | undefined;
  if (textParts.length > 0) {
    message = textParts.join(': ');
  }
  if (message === undefined && issues.length > 0) {
    message = issues.join('; ');
  }
  if (field === undefined) {
    const candidate = textParts.find((part) => /^(limit|cursor|query|page)$/i.test(part));
    if (candidate !== undefined) {
      field = candidate;
    }
  }

  return { message, issues, field, cause };
}

function buildPageQueryMessage(context: PageQueryErrorContext): string {
  if (context.message !== undefined) {
    return context.message;
  }
  return 'The page query is invalid: limit must be between 1 and 100 and cursor must be a valid opaque token.';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}