import { OrderItem, normalizeOrderItem, validateOrderItem } from './OrderItem';

/**
 * Cambios parciales de una orden junto con la version esperada.
 *
 * expectedVersion viaja obligatoriamente para implementar concurrencia
 * optimista: si otra escritura modifico la orden, el adaptador debe rechazar
 * la operacion en lugar de sobrescribir cambios ajenos.
 */
export interface UpdateOrderInput {
  expectedVersion: number;
  customerId?: string;
  items?: OrderItem[];
  status?: string;
}

export const UPDATE_ORDER_CONSTRAINTS = {
  customerIdMaxLength: 80,
  statusMaxLength: 40,
  minItems: 1,
  maxItems: 50,
} as const;

export type UpdateOrderInputParseResult =
  | { readonly ok: true; readonly value: UpdateOrderInput }
  | { readonly ok: false; readonly issues: readonly string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida unicamente los campos presentes, sin exigir cambios artificiales. */
export function validateUpdateOrderInput(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['body must be an object'];
  }

  const issues: string[] = [];
  const expectedVersion = value.expectedVersion;

  if (
    typeof expectedVersion !== 'number' ||
    !Number.isInteger(expectedVersion) ||
    expectedVersion < 1
  ) {
    issues.push('expectedVersion must be a positive integer');
  }

  if (value.customerId !== undefined) {
    if (typeof value.customerId !== 'string' || value.customerId.trim().length === 0) {
      issues.push('customerId must be a non-empty string when provided');
    } else if (value.customerId.trim().length > UPDATE_ORDER_CONSTRAINTS.customerIdMaxLength) {
      issues.push(
        `customerId must not exceed ${UPDATE_ORDER_CONSTRAINTS.customerIdMaxLength} characters`,
      );
    }
  }

  if (value.items !== undefined) {
    if (!Array.isArray(value.items)) {
      issues.push('items must be an array when provided');
    } else {
      if (
        value.items.length < UPDATE_ORDER_CONSTRAINTS.minItems ||
        value.items.length > UPDATE_ORDER_CONSTRAINTS.maxItems
      ) {
        issues.push(
          `items must contain between ${UPDATE_ORDER_CONSTRAINTS.minItems} and ${UPDATE_ORDER_CONSTRAINTS.maxItems} entries`,
        );
      }
      value.items.forEach((item, index) => {
        issues.push(...validateOrderItem(item, `items[${index}]`));
      });
    }
  }

  if (value.status !== undefined) {
    if (typeof value.status !== 'string' || value.status.trim().length === 0) {
      issues.push('status must be a non-empty string when provided');
    } else if (value.status.trim().length > UPDATE_ORDER_CONSTRAINTS.statusMaxLength) {
      issues.push(`status must not exceed ${UPDATE_ORDER_CONSTRAINTS.statusMaxLength} characters`);
    }
  }

  return issues;
}

/** Normaliza sin introducir propiedades undefined en el objeto resultante. */
export function normalizeUpdateOrderInput(input: UpdateOrderInput): UpdateOrderInput {
  const normalized: UpdateOrderInput = { expectedVersion: input.expectedVersion };

  if (input.customerId !== undefined) {
    normalized.customerId = input.customerId.trim();
  }
  if (input.items !== undefined) {
    normalized.items = input.items.map((item) => normalizeOrderItem(item));
  }
  if (input.status !== undefined) {
    normalized.status = input.status.trim();
  }

  return normalized;
}

/** Permite distinguir una actualizacion vacia de una con cambios reales. */
export function hasOrderChanges(input: UpdateOrderInput): boolean {
  return input.customerId !== undefined || input.items !== undefined || input.status !== undefined;
}

export function parseUpdateOrderInput(value: unknown): UpdateOrderInputParseResult {
  const issues = validateUpdateOrderInput(value);
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, value: normalizeUpdateOrderInput(value as UpdateOrderInput) };
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  return validateUpdateOrderInput(value).length === 0;
}