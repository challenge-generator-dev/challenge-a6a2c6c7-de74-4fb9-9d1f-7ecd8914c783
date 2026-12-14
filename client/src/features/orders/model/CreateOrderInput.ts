import { isOrderItem, isValidOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface CreateOrderInput {
  customerId: string;
  items: OrderItem[];
}

export type CreateOrderField = keyof CreateOrderInput;

export interface CreateOrderValidationIssue {
  field: CreateOrderField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.customerId === 'string' &&
    Array.isArray(value.items) &&
    value.items.every((item) => isOrderItem(item))
  );
}

export function validateCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderValidationIssue[] {
  const issues: CreateOrderValidationIssue[] = [];

  if (input.customerId.trim().length === 0) {
    issues.push({
      field: 'customerId',
      message: 'El identificador del cliente es obligatorio.',
    });
  }

  if (input.items.length === 0) {
    issues.push({
      field: 'items',
      message: 'La orden debe contener al menos una línea.',
    });
  } else if (input.items.some((item) => !isValidOrderItem(item))) {
    issues.push({
      field: 'items',
      message:
        'Cada línea debe tener producto, cantidad entera positiva y precio no negativo.',
    });
  }

  return issues;
}

export function isCreateOrderInputValid(input: CreateOrderInput): boolean {
  return validateCreateOrderInput(input).length === 0;
}