import { describe, expect, it } from 'vitest';

import { OrderDeleter } from '../orders/core/OrderDeleter';
import { OrderNotFound } from '../orders/domain/errors/OrderNotFound';
import { ValidationError } from '../orders/domain/errors/ValidationError';
import { OrderDeletionRepository } from '../orders/ports/OrderDeletionRepository';

const ORDER_ID = 'order-123';

class InMemoryOrderDeletionRepository implements OrderDeletionRepository {
  readonly deletedIds: string[] = [];
  private readonly failure?: unknown;

  constructor(failure?: unknown) {
    this.failure = failure;
  }

  async delete(id: string): Promise<void> {
    this.deletedIds.push(id);

    if (this.failure !== undefined) {
      throw this.failure;
    }
  }
}

describe('OrderDeleter', () => {
  it('elimina-orden-existente: delega el identificador exacto una sola vez', async () => {
    const repository = new InMemoryOrderDeletionRepository();
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete(ORDER_ID)).resolves.toBeUndefined();

    expect(repository.deletedIds).toEqual([ORDER_ID]);
  });

  it('error-id-invalido: lanza ValidationError sin invocar el repositorio', async () => {
    const repository = new InMemoryOrderDeletionRepository();
    const deleter = new OrderDeleter(repository);

    for (const invalidId of ['', '   ', 'id con espacios']) {
      await expect(deleter.delete(invalidId)).rejects.toBeInstanceOf(ValidationError);
    }

    expect(repository.deletedIds).toHaveLength(0);
  });

  it('error-orden-inexistente: propaga OrderNotFound sin informar un borrado exitoso', async () => {
    const notFound = new OrderNotFound(ORDER_ID);
    const repository = new InMemoryOrderDeletionRepository(notFound);
    const deleter = new OrderDeleter(repository);

    await expect(deleter.delete(ORDER_ID)).rejects.toBe(notFound);
    expect(repository.deletedIds).toEqual([ORDER_ID]);
  });
});