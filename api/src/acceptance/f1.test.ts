// src/acceptance/f1.test.ts
import { describe, expect, it, vi } from 'vitest';

import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

import { DynamoOrderCreator } from '../orders/adapters/dynamodb/DynamoOrderCreator';
import { OrderCreator } from '../orders/core/OrderCreator';
import { OrderAlreadyExists } from '../orders/domain/errors/OrderAlreadyExists';
import { PersistenceUnavailable } from '../orders/domain/errors/PersistenceUnavailable';
import { ValidationError } from '../orders/domain/errors/ValidationError';
import { CreateOrderInput } from '../orders/domain/models/CreateOrderInput';
import { Order } from '../orders/domain/models/Order';
import { Clock } from '../orders/ports/Clock';
import { IdGenerator } from '../orders/ports/IdGenerator';
import { OrderCreationRepository } from '../orders/ports/OrderCreationRepository';

const FIXED_ID = 'order-123';
const FIXED_NOW = '2024-05-01T10:00:00.000Z';
const TABLE_NAME = 'orders-table';

function validInput(): CreateOrderInput {
  return {
    customerId: '  customer-1  ',
    items: [
      { productId: ' product-1 ', productName: '  Café de origen  ', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', productName: 'Té verde', quantity: 1, unitPrice: 5 },
    ],
  };
}

function buildOrder(): Order {
  return {
    id: FIXED_ID,
    customerId: 'customer-1',
    items: [
      { productId: 'product-1', productName: 'Café de origen', quantity: 2, unitPrice: 10.5 },
    ],
    total: 21,
    status: 'PENDING',
    version: 1,
    createdAt: FIXED_NOW,
    updatedAt: FIXED_NOW,
  };
}

function buildOrderCreator() {
  const repository = { save: vi.fn(async (_order: Order) => undefined) };
  const ids = { generate: vi.fn(() => FIXED_ID) };
  const clock = { now: vi.fn(() => FIXED_NOW) };

  const creator = new OrderCreator(
    repository as unknown as OrderCreationRepository,
    ids as unknown as IdGenerator,
    clock as unknown as Clock,
  );

  return { creator, repository };
}

function buildDynamoOrderCreator(send: ReturnType<typeof vi.fn>) {
  const client = { send } as unknown as DynamoDBDocumentClient;
  return new DynamoOrderCreator(client, TABLE_NAME);
}

describe('OrderCreator', () => {
  it('crea-orden-valida: devuelve una orden PENDING versión 1 con total calculado y la persiste una vez', async () => {
    const { creator, repository } = buildOrderCreator();

    const order = await creator.create(validInput());

    expect(order).toEqual({
      id: FIXED_ID,
      customerId: 'customer-1',
      items: [
        { productId: 'product-1', productName: 'Café de origen', quantity: 2, unitPrice: 10.5 },
        { productId: 'product-2', productName: 'Té verde', quantity: 1, unitPrice: 5 },
      ],
      total: 26,
      status: 'PENDING',
      version: 1,
      createdAt: FIXED_NOW,
      updatedAt: FIXED_NOW,
    });
    expect(repository.save).toHaveBeenCalledTimes(1);
    expect(repository.save).toHaveBeenCalledWith(order);
  });

  it('error-entrada-invalida: lanza ValidationError y no invoca el repositorio', async () => {
    const { creator, repository } = buildOrderCreator();

    const withoutItems: CreateOrderInput = { customerId: 'customer-1', items: [] };
    const withInvalidQuantity: CreateOrderInput = {
      customerId: 'customer-1',
      items: [{ productId: 'product-1', productName: 'Café', quantity: 0, unitPrice: 10 }],
    };

    await expect(creator.create(withoutItems)).rejects.toBeInstanceOf(ValidationError);
    await expect(creator.create(withInvalidQuantity)).rejects.toBeInstanceOf(ValidationError);
    expect(repository.save).not.toHaveBeenCalled();
  });
});

describe('DynamoOrderCreator', () => {
  it('persiste-orden-condicionalmente: envía un Put con claves, índice y condición attribute_not_exists(PK)', async () => {
    const send = vi.fn().mockResolvedValue({});
    const creator = buildDynamoOrderCreator(send);

    await creator.save(buildOrder());

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0]?.[0] as {
      input: {
        TableName: string;
        ConditionExpression: string;
        Item: Record<string, unknown>;
      };
    };

    expect(command.input.TableName).toBe(TABLE_NAME);
    expect(command.input.ConditionExpression).toBe('attribute_not_exists(PK)');
    expect(command.input.Item).toMatchObject({
      PK: `ORDER#${FIXED_ID}`,
      SK: `ORDER#${FIXED_ID}`,
      GSI1PK: 'ORDERS',
      GSI1SK: `${FIXED_NOW}#${FIXED_ID}`,
      id: FIXED_ID,
      customerId: 'customer-1',
      status: 'PENDING',
      version: 1,
      total: 21,
      createdAt: FIXED_NOW,
      updatedAt: FIXED_NOW,
    });
  });

  it('error-orden-duplicada: traduce ConditionalCheckFailedException a OrderAlreadyExists', async () => {
    const sdkError = new Error('The conditional request failed');
    sdkError.name = 'ConditionalCheckFailedException';
    const send = vi.fn().mockRejectedValue(sdkError);
    const creator = buildDynamoOrderCreator(send);

    await expect(creator.save(buildOrder())).rejects.toBeInstanceOf(OrderAlreadyExists);
  });

  it('error-fallo-dynamodb: traduce un fallo del SDK a PersistenceUnavailable', async () => {
    const send = vi.fn().mockRejectedValue(new Error('socket timeout'));
    const creator = buildDynamoOrderCreator(send);

    await expect(creator.save(buildOrder())).rejects.toBeInstanceOf(PersistenceUnavailable);
    expect(send).toHaveBeenCalledTimes(1);
  });
});