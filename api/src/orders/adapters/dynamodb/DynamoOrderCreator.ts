// TODO(reto): archivo stubbeado; implementa los cuerpos.
// src/orders/adapters/dynamodb/DynamoOrderCreator.ts
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { OrderAlreadyExists } from '../../domain/errors/OrderAlreadyExists';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { Order } from '../../domain/models/Order';
import { OrderCreationRepository } from '../../ports/OrderCreationRepository';

/** Vista estructural mínima del cliente documental que usa el adaptador. */
interface DocumentClientPort {
  send(command: PutCommand): Promise<unknown>;
}

function createDomainError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createDomainError');
}

function isConditionalCheckFailed(error: unknown): boolean {
  throw new Error('TODO(reto): isConditionalCheckFailed');
}

/**
 * Adaptador de persistencia para la creación de órdenes.
 *
 * Traduce el agregado a la representación de un solo ítem de DynamoDB:
 * PK/SK identifican la orden y GSI1 soporta el listado cronológico. La
 * condición attribute_not_exists(PK) garantiza que una creación nunca
 * sobrescriba una orden existente.
 */
export class DynamoOrderCreator implements OrderCreationRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = tableName;
  }

  async save(order: Order): Promise<void> {
    throw new Error('TODO(reto): save');
  }
}