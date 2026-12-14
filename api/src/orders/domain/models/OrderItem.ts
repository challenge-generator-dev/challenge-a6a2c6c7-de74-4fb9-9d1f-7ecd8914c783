/**
 * Linea de una orden: producto, cantidad y precio unitario.
 *
 * El modelo es deliberadamente plano para poder serializarlo tanto hacia el
 * borde HTTP como hacia el adaptador de DynamoDB sin acoplar el dominio a
 * ninguno de los dos formatos.
 */

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export const ORDER_ITEM_CONSTRAINTS = {
  productIdMaxLength: 80,
  productNameMaxLength: 160,
  minQuantity: 1,
  maxQuantity: 1_000,
  minUnitPrice: 0,
  maxUnitPrice: 1_000_000,
} as const;

/** Redondea importes a dos decimales evitando residuos binarios tipicos. */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Subtotal de la linea ya redondeado a la unidad monetaria minima. */
export function calculateItemSubtotal(item: OrderItem): number {
  return roundMoney(item.quantity * item.unitPrice);
}

/**
 * Normaliza una linea valida: recorta textos y fija el precio a dos decimales.
 * Debe ejecutarse despues de validar la entrada cruda.
 */
export function normalizeOrderItem(item: OrderItem): OrderItem {
  return {
    productId: item.productId.trim(),
    productName: item.productName.trim(),
    quantity: item.quantity,
    unitPrice: roundMoney(item.unitPrice),
  };
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.trim().length > 0 &&
    typeof candidate.productName === 'string' &&
    candidate.productName.trim().length > 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity >= ORDER_ITEM_CONSTRAINTS.minQuantity &&
    candidate.quantity <= ORDER_ITEM_CONSTRAINTS.maxQuantity &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice) &&
    candidate.unitPrice >= ORDER_ITEM_CONSTRAINTS.minUnitPrice &&
    candidate.unitPrice <= ORDER_ITEM_CONSTRAINTS.maxUnitPrice
  );
}