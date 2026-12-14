// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../domain/errors/ValidationError';
import {
  CreateOrderInput,
  normalizeCreateOrderInput,
  validateCreateOrderInput,
} from '../domain/models/CreateOrderInput';
import { Order, ORDER_STATUS, computeOrderTotal } from '../domain/models/Order';
import { Clock } from '../ports/Clock';
import { IdGenerator } from '../ports/IdGenerator';
import { OrderCreationRepository } from '../ports/OrderCreationRepository';

/** Vista estructural mínima del generador de identificadores. */
interface IdGeneratorPort {
  generate(): string;
}

/** Vista estructural mínima del reloj: el adaptador puede devolver Date o ISO-8601. */
interface ClockPort {
  now(): unknown;
}

/** Vista estructural mínima del puerto de persistencia de creación. */
interface OrderCreationPort {
  save(order: Order): Promise<void>;
}

function createDomainError<T>(errorType: unknown, ...args: unknown[]): T {
  throw new Error('TODO(reto): createDomainError');
}

function toIsoTimestamp(value: unknown): string {
  throw new Error('TODO(reto): toIsoTimestamp');
}

/**
 * Caso de uso de creación de órdenes.
 *
 * Valida la entrada antes de tocar cualquier colaborador, calcula el total
 * con las reglas del dominio e inicializa los invariantes de una orden nueva
 * (estado PENDING y versión 1). La persistencia se delega exclusivamente al
 * puerto OrderCreationRepository para que el núcleo no conozca DynamoDB.
 */
export class OrderCreator {
  private readonly repository: OrderCreationPort;
  private readonly ids: IdGeneratorPort;
  private readonly clock: ClockPort;

  constructor(repository: OrderCreationRepository, ids: IdGenerator, clock: Clock) {
    this.repository = repository as unknown as OrderCreationPort;
    this.ids = ids as unknown as IdGeneratorPort;
    this.clock = clock as unknown as ClockPort;
  }

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }
}