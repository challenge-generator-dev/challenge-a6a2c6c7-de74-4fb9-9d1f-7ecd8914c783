export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export type OrderItemNumericField = 'quantity' | 'unitPrice';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.productId === 'string' &&
    typeof value.productName === 'string' &&
    typeof value.quantity === 'number' &&
    Number.isFinite(value.quantity) &&
    typeof value.unitPrice === 'number' &&
    Number.isFinite(value.unitPrice)
  );
}

export function isValidOrderItem(item: OrderItem): boolean {
  return (
    item.productId.trim().length > 0 &&
    item.productName.trim().length > 0 &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0
  );
}

export function calculateOrderItemSubtotal(item: OrderItem): number {
  return item.quantity * item.unitPrice;
}

export function isPositiveOrderItemNumber(
  field: OrderItemNumericField,
  value: number,
): boolean {
  if (!Number.isFinite(value)) {
    return false;
  }

  return field === 'quantity'
    ? Number.isInteger(value) && value > 0
    : value >= 0;
}