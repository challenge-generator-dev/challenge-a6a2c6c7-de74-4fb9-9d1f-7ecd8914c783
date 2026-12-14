// TODO(reto): archivo stubbeado; implementa los cuerpos.
// src/orders/adapters/dynamodb/DynamoOrderEditorRepository.ts
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb';
import { GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb';
import { OrderNotFound } from '../../domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../../domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { Order, isOrder } from '../../domain/models/Order';
import type { OrderEditRepository } from '../../ports/OrderEditRepository';

type ErrorConstructor<T> = new (...args: unknown[]) => T;

interface DocumentClientPort {
  send(command: GetCommand | PutCommand): Promise<unknown>;
}

function createError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createError');
}

function isRecord(value: unknown): value is Record<string, unknown> {
  throw new Error('TODO(reto): isRecord');
}

function isConditionalCheckFailed(error: unknown): boolean {
  throw new Error('TODO(reto): isConditionalCheckFailed');
}

function mapStoredItem(value: unknown): Order {
  throw new Error('TODO(reto): mapStoredItem');
}

/**
 * Adaptador de lectura y actualización con concurrencia optimista.
 *
 * La orden recibida por update ya contiene la nueva versión. La condición de
 * DynamoDB exige que la versión persistida sea exactamente una unidad menor,
 * que corresponde al expectedVersion validado por el caso de uso.
 */
export class DynamoOrderEditorRepository implements OrderEditRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = tableName;
  }

  async findById(id: string): Promise<Order | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(order: Order): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  private orderKey(id: string): string {
    throw new Error('TODO(reto): orderKey');
  }
}