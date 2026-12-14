/**
 * Error de dominio para transiciones de estado no permitidas.
 *
 * El ciclo de vida valido es PENDING -> CONFIRMED/CANCELLED y
 * CONFIRMED -> COMPLETED/CANCELLED; COMPLETED y CANCELLED son terminales.
 * El caso de uso lanza este error antes de persistir para no dejar la orden
 * en un estado inconsistente ni incrementar su version.
 */
export class InvalidOrderTransition extends Error {
  /** Codigo estable para que el borde HTTP responda 409 Conflict. */
  readonly code = 'INVALID_ORDER_TRANSITION' as const;
  /** Estado persistido en el momento de intentar el cambio. */
  readonly currentStatus: string;
  /** Estado que el cliente intento asignar. */
  readonly requestedStatus: string;
  /** Orden afectada, cuando el caso de uso la tiene disponible. */
  readonly orderId?: string;

  constructor(currentStatus: string, requestedStatus: string, orderId?: string, message?: string) {
    const from = normalizeStatus(currentStatus);
    const to = normalizeStatus(requestedStatus);
    const normalizedOrderId = orderId !== undefined ? orderId.trim() : '';

    super(message ?? buildTransitionMessage(from, to, normalizedOrderId));

    this.name = 'InvalidOrderTransition';
    this.currentStatus = from;
    this.requestedStatus = to;
    this.orderId = normalizedOrderId.length > 0 ? normalizedOrderId : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, InvalidOrderTransition);
    }
  }

  /** Atajo explicito para los casos de uso que conocen el agregado completo. */
  static forOrder(orderId: string, currentStatus: string, requestedStatus: string): InvalidOrderTransition {
    return new InvalidOrderTransition(currentStatus, requestedStatus, orderId);
  }

  /** Alias semantico para consumidores que prefieren from/to. */
  get from(): string {
    return this.currentStatus;
  }

  get to(): string {
    return this.requestedStatus;
  }

  /** Conservar el mismo estado es valido por diseno; aqui nunca deberia ocurrir. */
  isNoOp(): boolean {
    return this.currentStatus === this.requestedStatus;
  }

  /** Forma serializable sin exponer reglas internas de persistencia. */
  toJSON(): {
    name: string;
    code: string;
    message: string;
    currentStatus: string;
    requestedStatus: string;
    orderId?: string;
  } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      currentStatus: this.currentStatus,
      requestedStatus: this.requestedStatus,
      ...(this.orderId !== undefined ? { orderId: this.orderId } : {}),
    };
  }
}

function normalizeStatus(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function buildTransitionMessage(currentStatus: string, requestedStatus: string, orderId: string): string {
  const target = orderId.length > 0 ? ` for order ${orderId}` : '';
  const from = currentStatus.length > 0 ? currentStatus : '<unknown>';
  const to = requestedStatus.length > 0 ? requestedStatus : '<unknown>';
  return `Cannot transition order${target} from ${from} to ${to}`;
}