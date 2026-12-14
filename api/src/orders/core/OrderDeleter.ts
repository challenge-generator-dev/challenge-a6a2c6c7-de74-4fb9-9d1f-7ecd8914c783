// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { PersistenceUnavailable } from '../domain/errors/PersistenceUnavailable';
import { ValidationError } from '../domain/errors/ValidationError';
import { OrderDeletionRepository } from '../ports/OrderDeletionRepository';

function validateOrderIdentifier(id: string): string[] {
  throw new Error('TODO(reto): validateOrderIdentifier');
}

export class OrderDeleter {
  private readonly repository: OrderDeletionRepository;

  constructor(repository: OrderDeletionRepository) {
    this.repository = repository;
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}