/**
 * Error de dominio para lecturas, actualizaciones o borrados de ordenes
 * inexistentes.
 *
 * Evita que el adaptador filtre respuestas crudas de DynamoDB (item vacio o
 * ConditionalCheckFailed) y entrega un unico tipo que el borde HTTP traduce a
 * 404 Not Found sin revelar detalles de la tabla.
 */
export class OrderNotFound extends Error {
  /** Identificador solicitado por el cliente. */
  readonly orderId: string;
  /** Codigo estable para construir respuestas de error consistentes. */
  readonly code = 'ORDER_NOT_FOUND' as const;

  constructor(orderId: string, message?: string) {
    const normalizedId = typeof orderId === 'string' ? orderId.trim() : '';
    const printableId = normalizedId.length > 0 ? normalizedId : '<unknown>';
    super(message ?? `Order ${printableId} was not found`);

    this.name = 'OrderNotFound';
    this.orderId = normalizedId;

    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, OrderNotFound);
    }
  }

  /** Atajo legible para los casos de uso que ya validaron el identificador. */
  static forId(orderId: string): OrderNotFound {
    return new OrderNotFound(orderId);
  }

  /** Indica si el identificador recibido tenia contenido util. */
  hasOrderId(): boolean {
    return this.orderId.length > 0;
  }

  /** Representacion segura para logs y cuerpos de error controlados. */
  toJSON(): { name: string; code: string; message: string; orderId: string } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      orderId: this.orderId,
    };
  }
}