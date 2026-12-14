import { DeleteCommand } from '@aws-sdk/lib-dynamodb';

import { OrderNotFound } from '../../domain/errors/OrderNotFound';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { OrderDeletionRepository } from '../../ports/OrderDeletionRepository';
import { DynamoDBDocumentClient } from './DynamoDbDocumentClient';

const ORDER_KEY_PREFIX = 'ORDER#';
const CONDITIONAL_FAILURE_PATTERN = /conditional[\s_-]*check[\s_-]*failed/i;

interface DocumentClientPort {
  send(command: DeleteCommand): Promise<unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * DynamoDB puede reportar el fallo condicional como name, code o __type,
 * dependiendo de si el error viene del SDK o de un doble de pruebas.
 */
function isConditionalCheckFailed(error: unknown): boolean {
  if (typeof error === 'string') {
    return CONDITIONAL_FAILURE_PATTERN.test(error);
  }

  if (!isRecord(error)) {
    return false;
  }

  const candidates = [error.name, error.code, error.__type, error.message];
  return candidates.some(
    (candidate) =>
      typeof candidate === 'string' && CONDITIONAL_FAILURE_PATTERN.test(candidate),
  );
}

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'Unknown DynamoDB error';
}

/**
 * Adaptador de borrado condicional de ordenes.
 *
 * La condicion attribute_exists(PK) hace atomica la distincion entre una
 * orden existente y una inexistente: si otra operacion la elimino antes,
 * DynamoDB rechaza el DeleteItem y el adaptador lo traduce a OrderNotFound.
 */
export class DynamoOrderDeleter implements OrderDeletionRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client;
    this.tableName = tableName;
  }

  async delete(id: string): Promise<void> {
    try {
      const key = this.orderKey(id);
      const command = new DeleteCommand({
        TableName: this.tableName,
        Key: {
          PK: key,
          SK: key,
        },
        ConditionExpression: 'attribute_exists(PK)',
      });

      await this.client.send(command);
    } catch (error: unknown) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFound(id);
      }

      const detail = describeError(error);
      throw new PersistenceUnavailable(
        `DynamoDB could not delete order ${id}: ${detail}`,
        { cause: error, operation: 'delete' },
      );
    }
  }

  private orderKey(id: string): string {
    return `${ORDER_KEY_PREFIX}${id}`;
  }
}