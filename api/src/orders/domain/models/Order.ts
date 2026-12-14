import { OrderItem, calculateItemSubtotal, roundMoney, isOrderItem } from './OrderItem';

/**
 * Estados conocidos del ciclo de vida. El contrato HTTP expone status como
 * string para no romper clientes cuando se incorporen nuevos estados.
 */
export const ORDER_STATUS = {
  pending: 'PENDING',
  confirmed: 'CONFIRMED',
  completed: 'COMPLETED',
  cancelled: 'CANCELLED',
} as const;

export type KnownOrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

/**
 * Modelo de dominio de la orden.
 *
 * No contiene PK, SK, GSI ni AttributeValue: esa representacion pertenece al
 * adaptador de DynamoDB. Las fechas viajan como ISO-8601 para que el borde
 * HTTP y la persistencia compartan un formato estable.
 */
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

const ALLOWED_TRANSITIONS: Readonly<Record<string, readonly string[]>> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [],
  CANCELLED: [],
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isIsoTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && !Number.isNaN(Date.parse(value));
}

export function isKnownOrderStatus(status: string): status is KnownOrderStatus {
  return (Object.values(ORDER_STATUS) as readonly string[]).includes(status);
}

/**
 * Indica si una transicion es valida. Mantener el mismo estado se considera
 * valido para que las actualizaciones parciales sean naturalmente idempotentes.
 */
export function canTransitionOrderStatus(from: string, to: string): boolean {
  if (from === to) {
    return true;
  }
  const allowed = ALLOWED_TRANSITIONS[from];
  return allowed !== undefined && allowed.includes(to);
}

/** Suma los subtotales de las lineas y redondea el total final. */
export function computeOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce((accumulator, item) => accumulator + calculateItemSubtotal(item), 0);
  return roundMoney(total);
}

/**
 * Devuelve una copia de la orden con el total recalculado desde sus lineas.
 * Nunca muta la instancia recibida, lo que simplifica pruebas y concurrencia.
 */
export function withRecalculatedTotal(order: Order): Order {
  const items = order.items.map((item) => ({ ...item }));
  return {
    ...order,
    items,
    total: computeOrderTotal(items),
  };
}

/** Type guard estricto para datos que cruzan una frontera no confiable. */
export function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;

  if (!isNonEmptyString(candidate.id) || !isNonEmptyString(candidate.customerId)) {
    return false;
  }

  if (!Array.isArray(candidate.items) || candidate.items.length === 0) {
    return false;
  }

  if (!candidate.items.every((item) => isOrderItem(item))) {
    return false;
  }

  if (
    typeof candidate.total !== 'number' ||
    !Number.isFinite(candidate.total) ||
    candidate.total < 0
  ) {
    return false;
  }

  if (!isNonEmptyString(candidate.status)) {
    return false;
  }

  if (
    typeof candidate.version !== 'number' ||
    !Number.isInteger(candidate.version) ||
    candidate.version < 1
  ) {
    return false;
  }

  return isIsoTimestamp(candidate.createdAt) && isIsoTimestamp(candidate.updatedAt);
}