import { OrderItem, normalizeOrderItem, validateOrderItem } from './OrderItem';

/**
 * Entrada para crear una orden.
 *
 * El cliente no controla id, version, total ni marcas de tiempo: esos datos
 * los asigna el caso de uso para preservar los invariantes del agregado.
 */
export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export const CREATE_ORDER_CONSTRAINTS = {
  customerIdMaxLength: 80,
  minItems: 1,
  maxItems: 50,
} as const;

export type CreateOrderInputParseResult =
  | { readonly ok: true; readonly value: CreateOrderInput }
  | { readonly ok: false; readonly issues: readonly string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida la forma cruda de la entrada sin convertirla todavia en dominio. */
export function validateCreateOrderInput(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['body must be an object'];
  }

  const issues: string[] = [];
  const customerId = value.customerId;
  const items = value.items;

  if (typeof customerId !== 'string' || customerId.trim().length === 0) {
    issues.push('customerId must be a non-empty string');
  } else if (customerId.trim().length > CREATE_ORDER_CONSTRAINTS.customerIdMaxLength) {
    issues.push(
      `customerId must not exceed ${CREATE_ORDER_CONSTRAINTS.customerIdMaxLength} characters`,
    );
  }

  if (!Array.isArray(items)) {
    issues.push('items must be an array');
  } else {
    if (
      items.length < CREATE_ORDER_CONSTRAINTS.minItems ||
      items.length > CREATE_ORDER_CONSTRAINTS.maxItems
    ) {
      issues.push(
        `items must contain between ${CREATE_ORDER_CONSTRAINTS.minItems} and ${CREATE_ORDER_CONSTRAINTS.maxItems} entries`,
      );
    }
    items.forEach((item, index) => {
      issues.push(...validateOrderItem(item, `items[${index}]`));
    });
  }

  return issues;
}

/** Recorta identificadores y textos una vez que la entrada ya fue validada. */
export function normalizeCreateOrderInput(input: CreateOrderInput): CreateOrderInput {
  return {
    customerId: input.customerId.trim(),
    items: input.items.map((item) => normalizeOrderItem(item)),
  };
}

/**
 * Atajo para los bordes HTTP: valida y, solo si no hay problemas, entrega el
 * DTO normalizado listo para el caso de uso.
 */
export function parseCreateOrderInput(value: unknown): CreateOrderInputParseResult {
  const issues = validateCreateOrderInput(value);
  if (issues.length > 0) {
    return { ok: false, issues };
  }
  return { ok: true, value: normalizeCreateOrderInput(value as CreateOrderInput) };
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  return validateCreateOrderInput(value).length === 0;
}