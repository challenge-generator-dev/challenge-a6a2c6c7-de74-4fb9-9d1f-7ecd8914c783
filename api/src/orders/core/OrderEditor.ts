// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidOrderTransition } from '../domain/errors/InvalidOrderTransition';
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { ValidationError } from '../domain/errors/ValidationError';
import {
  Order,
  canTransitionOrderStatus,
  computeOrderTotal,
} from '../domain/models/Order';
import {
  UpdateOrderInput,
  hasOrderChanges,
  normalizeUpdateOrderInput,
  validateUpdateOrderInput,
} from '../domain/models/UpdateOrderInput';
import type { Clock } from '../ports/Clock';
import type { OrderEditRepository } from '../ports/OrderEditRepository';

type ErrorConstructor<T> = new (...args: unknown[]) => T;

function createError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createError');
}

function toIsoTimestamp(value: unknown): string {
  throw new Error('TODO(reto): toIsoTimestamp');
}

/**
 * Caso de uso de lectura y edición de órdenes.
 *
 * La concurrencia optimista viaja en expectedVersion: la orden resultante
 * incrementa esa versión esperada y el adaptador la usa como condición de
 * escritura. Así una lectura obsoleta no puede sobrescribir cambios ajenos.
 */
export class OrderEditor {
  private readonly repository: OrderEditRepository;
  private readonly clock: Clock;

  constructor(repository: OrderEditRepository, clock: Clock) {
    this.repository = repository;
    this.clock = clock;
  }

  async getById(id: string): Promise<Order> {
    throw new Error('TODO(reto): getById');
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): update');
  }
}