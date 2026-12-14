/** Código estable para distinguir colisiones sin inspeccionar el mensaje. */
export const ORDER_ALREADY_EXISTS_CODE = 'ORDER_ALREADY_EXISTS';

/**
 * Error de dominio producido cuando una creación intenta reutilizar la
 * identidad de una orden ya persistida.
 *
 * La implementación admite el identificador como argumento habitual y, para
 * adaptadores que necesiten conservar un mensaje propio, una forma explícita
 * de mensaje más identificador. No contiene detalles del SDK ni de DynamoDB.
 */
export class OrderAlreadyExists extends Error {
  public readonly code = ORDER_ALREADY_EXISTS_CODE;
  public readonly orderId?: string;

  constructor(orderIdOrMessage: string, orderId?: string) {
    const hasCustomMessage = orderId !== undefined;
    const resolvedOrderId = hasCustomMessage ? orderId : orderIdOrMessage;
    const normalizedId =
      typeof resolvedOrderId === 'string' ? resolvedOrderId.trim() : '';

    const message = hasCustomMessage
      ? orderIdOrMessage
      : normalizedId.length > 0
        ? `Order ${normalizedId} already exists.`
        : 'The order already exists.';

    super(message);

    this.name = 'OrderAlreadyExists';
    this.orderId = normalizedId.length > 0 ? normalizedId : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, new.target);
  }

  /** Construye el error conservando un mensaje contextual del adaptador. */
  static withMessage(message: string, orderId: string): OrderAlreadyExists {
    return new OrderAlreadyExists(message, orderId);
  }

  /** Representación segura para registros y respuestas de error. */
  toJSON(): {
    code: string;
    message: string;
    orderId?: string;
  } {
    const payload: { code: string; message: string; orderId?: string } = {
      code: this.code,
      message: this.message,
    };

    if (this.orderId !== undefined) {
      payload.orderId = this.orderId;
    }

    return payload;
  }
}