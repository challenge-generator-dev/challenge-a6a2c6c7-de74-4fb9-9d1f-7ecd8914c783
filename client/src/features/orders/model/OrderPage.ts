import { isOrder } from './Order';
import type { Order } from './Order';

export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

export interface OrderPageSummary {
  orderCount: number;
  hasNextPage: boolean;
  nextCursor?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isOrderPage(value: unknown): value is OrderPage {
  if (!isRecord(value) || !Array.isArray(value.orders)) {
    return false;
  }

  if (!value.orders.every((order) => isOrder(order))) {
    return false;
  }

  return (
    value.nextCursor === undefined || typeof value.nextCursor === 'string'
  );
}

export function hasNextOrderPage(page: OrderPage): boolean {
  return (
    typeof page.nextCursor === 'string' &&
    page.nextCursor.trim().length > 0
  );
}

export function findOrderInPage(
  page: OrderPage,
  orderId: string,
): Order | undefined {
  return page.orders.find((order) => order.id === orderId);
}

export function summarizeOrderPage(page: OrderPage): OrderPageSummary {
  if (hasNextOrderPage(page) && page.nextCursor !== undefined) {
    return {
      orderCount: page.orders.length,
      hasNextPage: true,
      nextCursor: page.nextCursor,
    };
  }

  return {
    orderCount: page.orders.length,
    hasNextPage: false,
  };
}

export function replaceOrderInPage(
  page: OrderPage,
  replacement: Order,
): OrderPage {
  let replaced = false;
  const orders = page.orders.map((order) => {
    if (order.id !== replacement.id) {
      return order;
    }

    replaced = true;
    return replacement.version >= order.version ? replacement : order;
  });

  return replaced ? { ...page, orders } : page;
}