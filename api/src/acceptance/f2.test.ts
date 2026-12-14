import { describe, expect, it } from 'vitest';
import { DynamoOrderEditorRepository } from '../orders/adapters/dynamodb/DynamoOrderEditorRepository';
import type { DynamoDBDocumentClient } from '../orders/adapters/dynamodb/DynamoDbDocumentClient';
import { InvalidOrderTransition } from '../orders/domain/errors/InvalidOrderTransition';
import { OrderNotFound } from '../orders/domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../orders/domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../orders/domain/errors/PersistenceUnavailable';
import type { Order } from '../orders/domain/models/Order';
import { OrderEditor } from '../orders/core/OrderEditor';
import type { Clock } from '../orders/ports/Clock';
import type { OrderEditRepository } from '../orders/ports/OrderEditRepository';

const TABLE_NAME = 'orders-test';
const NOW = '2025-02-10T12:00:00.000Z';

function buildOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: 'order-1',
    customerId: 'customer-1',
    items: [
      {
        productId: 'product-1',
        productName: 'Teclado',
        quantity: 2,
        unitPrice: 12.5,
      },
    ],
    total: 25,
    status: 'PENDING',
    version: 3,
    createdAt: '2025-02-01T08:00:00.000Z',
    updatedAt: '2025-02-01T08:00:00.000Z',
    ...overrides,
  };
}

class InMemoryOrderEditRepository implements OrderEditRepository {
  readonly updates: Order[] = [];
  private current: Order | null;

  constructor(initial: Order | null) {
    this.current = initial;
  }

  async findById(id: string): Promise<Order | null> {
    if (this.current === null || this.current.id !== id) {
      return null;
    }
    return this.current;
  }

  async update(order: Order): Promise<void> {
    this.updates.push(order);
    this.current = order;
  }
}

class DocumentClientDouble {
  readonly commands: Array<{ input: Record<string, unknown> }> = [];
  private readonly responder: (command: unknown) => Promise<unknown>;

  constructor(responder: (command: unknown) => Promise<unknown>) {
    this.responder = responder;
  }

  send(command: unknown): Promise<unknown> {
    this.commands.push(command as { input: Record<string, unknown> });
    return this.responder(command);
  }
}

function buildRepository(client: DocumentClientDouble): DynamoOrderEditorRepository {
  return new DynamoOrderEditorRepository(
    client as unknown as DynamoDBDocumentClient,
    TABLE_NAME,
  );
}

describe('fase f2 - lectura y edición de órdenes', () => {
  it('lee-orden-existente', async () => {
    const order = buildOrder();
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(editor.getById(order.id)).resolves.toEqual(order);
    expect(repository.updates).toHaveLength(0);
  });

  it('error-orden-inexistente', async () => {
    const repository = new InMemoryOrderEditRepository(null);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(editor.getById('missing-order')).rejects.toBeInstanceOf(OrderNotFound);
    expect(repository.updates).toHaveLength(0);
  });

  it('actualiza-orden-valida', async () => {
    const order = buildOrder();
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    const result = await editor.update(order.id, {
      expectedVersion: 3,
      status: 'CONFIRMED',
      items: [
        {
          productId: 'product-2',
          productName: 'Mouse',
          quantity: 2,
          unitPrice: 15,
        },
      ],
    });

    expect(result.id).toBe(order.id);
    expect(result.status).toBe('CONFIRMED');
    expect(result.items).toEqual([
      {
        productId: 'product-2',
        productName: 'Mouse',
        quantity: 2,
        unitPrice: 15,
      },
    ]);
    expect(result.total).toBe(30);
    expect(result.version).toBe(4);
    expect(result.createdAt).toBe(order.createdAt);
    expect(result.updatedAt).toBe(NOW);
    expect(repository.updates).toHaveLength(1);
    expect(repository.updates[0]).toEqual(result);
  });

  it('error-transicion-invalida', async () => {
    const order = buildOrder({ status: 'DELIVERED' });
    const repository = new InMemoryOrderEditRepository(order);
    const editor = new OrderEditor(repository, { now: () => new Date(NOW) } as Clock);

    await expect(
      editor.update(order.id, { expectedVersion: 3, status: 'PENDING' }),
    ).rejects.toBeInstanceOf(InvalidOrderTransition);
    expect(repository.updates).toHaveLength(0);
  });
});

describe('fase f2 - adaptador DynamoDB de edición', () => {
  it('lee-y-mapea-item', async () => {
    const order = buildOrder({ status: 'CONFIRMED' });
    const client = new DocumentClientDouble(async () => ({
      Item: {
        ...order,
        PK: `ORDER#${order.id}`,
        SK: `ORDER#${order.id}`,
        GSI1PK: 'ORDERS',
        GSI1SK: `${order.createdAt}#${order.id}`,
      },
    }));
    const repository = buildRepository(client);

    await expect(repository.findById(order.id)).resolves.toEqual(order);

    expect(client.commands).toHaveLength(1);
    expect(client.commands[0].input.TableName).toBe(TABLE_NAME);
    expect(client.commands[0].input.Key).toEqual({
      PK: `ORDER#${order.id}`,
      SK: `ORDER#${order.id}`,
    });
  });

  it('actualiza-con-version-esperada', async () => {
    const client = new DocumentClientDouble(async () => ({}));
    const repository = buildRepository(client);
    const order = buildOrder({ version: 4 });

    await repository.update(order);

    expect(client.commands).toHaveLength(1);
    const input = client.commands[0].input;
    expect(input.TableName).toBe(TABLE_NAME);
    expect(input.Item).toMatchObject({
      PK: `ORDER#${order.id}`,
      SK: `ORDER#${order.id}`,
      GSI1PK: 'ORDERS',
      GSI1SK: `${order.createdAt}#${order.id}`,
      id: order.id,
      version: 4,
    });
    expect(input.ConditionExpression).toContain('attribute_exists(PK)');
    expect(input.ConditionExpression).toContain('version = :expectedVersion');
    expect(input.ExpressionAttributeNames).toEqual({ '#version': 'version' });
    expect(input.ExpressionAttributeValues).toEqual({ ':expectedVersion': 3 });
  });

  it('error-conflicto-version', async () => {
    const conditionalError = new Error('The conditional request failed');
    conditionalError.name = 'ConditionalCheckFailedException';
    const client = new DocumentClientDouble(async () => {
      throw conditionalError;
    });
    const repository = buildRepository(client);

    await expect(repository.update(buildOrder({ version: 4 }))).rejects.toBeInstanceOf(
      OrderWriteConflict,
    );
  });

  it('error-fallo-sdk-actualizacion', async () => {
    const client = new DocumentClientDouble(async () => {
      throw new Error('DynamoDB socket timeout');
    });
    const repository = buildRepository(client);

    await expect(repository.findById('order-1')).rejects.toBeInstanceOf(PersistenceUnavailable);
    await expect(repository.update(buildOrder({ version: 4 }))).rejects.toBeInstanceOf(
      PersistenceUnavailable,
    );
  });
});