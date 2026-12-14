import { isOrderItem, isValidOrderItem } from './OrderItem';
import type { OrderItem } from './OrderItem';

export interface UpdateOrderInput {
  expectedVersion: number;
  customerId?: string;
  items?: OrderItem[];
  status?: string;
}

export type UpdateOrderField = keyof UpdateOrderInput;
export type UpdateOrderValidationField = UpdateOrderField | 'form';

export interface UpdateOrderValidationIssue {
  field: UpdateOrderValidationField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!isRecord(value)) {
    return false;
  }

  const validVersion =
    typeof value.expectedVersion === 'number' &&
    Number.isInteger(value.expectedVersion) &&
    value.expectedVersion >= 0;
  const validCustomer =
    value.customerId === undefined || typeof value.customerId === 'string';
  const validItems =
    value.items === undefined ||
    (Array.isArray(value.items) &&
      value.items.every((item) => isOrderItem(item)));
  const validStatus =
    value.status === undefined || typeof value.status === 'string';

  return validVersion && validCustomer && validItems && validStatus;
}

export function hasOrderChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerId !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function validateUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderValidationIssue[] {
  const issues: UpdateOrderValidationIssue[] = [];

  if (!Number.isInteger(input.expectedVersion) || input.expectedVersion < 0) {
    issues.push({
      field: 'expectedVersion',
      message: 'La versión esperada debe ser un entero no negativo.',
    });
  }

  if (!hasOrderChanges(input)) {
    issues.push({
      field: 'form',
      message: 'La actualización debe incluir al menos un cambio.',
    });
  }

  if (
    input.customerId !== undefined &&
    input.customerId.trim().length === 0
  ) {
    issues.push({
      field: 'customerId',
      message: 'El identificador del cliente no puede estar vacío.',
    });
  }

  if (input.items !== undefined) {
    if (input.items.length === 0) {
      issues.push({
        field: 'items',
        message: 'La orden no puede quedar sin líneas.',
      });
    } else if (input.items.some((item) => !isValidOrderItem(item))) {
      issues.push({
        field: 'items',
        message: 'Una o más líneas de la orden no son válidas.',
      });
    }
  }

  if (input.status !== undefined && input.status.trim().length === 0) {
    issues.push({
      field: 'status',
      message: 'El estado no puede estar vacío.',
    });
  }

  return issues;
}