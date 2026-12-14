import { isOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export type OrderIdentity = Pick<Order, 'id' | 'version'>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.customerId === 'string' &&
    Array.isArray(value.items) &&
    value.items.every((item) => isOrderItem(item)) &&
    typeof value.total === 'number' &&
    Number.isFinite(value.total) &&
    typeof value.status === 'string' &&
    typeof value.version === 'number' &&
    Number.isInteger(value.version) &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string'
  );
}

export function calculateOrderItemsTotal(
  order: Pick<Order, 'items'>,
): number {
  return order.items.reduce(
    (total, item) => total + item.quantity * item.unitPrice,
    0,
  );
}

export function hasExpectedOrderVersion(
  order: OrderIdentity,
  expectedVersion: number,
): boolean {
  return (
    Number.isInteger(expectedVersion) &&
    expectedVersion >= 0 &&
    order.version === expectedVersion
  );
}

export function canReplaceConfirmedOrder(
  confirmed: Order,
  candidate: Order,
): boolean {
  return (
    confirmed.id === candidate.id &&
    candidate.version >= confirmed.version
  );
}