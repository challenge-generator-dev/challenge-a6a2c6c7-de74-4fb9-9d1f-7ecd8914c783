// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';
import { OrderPage } from '../domain/models/OrderPage';
import { PAGE_QUERY_CONSTRAINTS, PageQuery } from '../domain/models/PageQuery';
import { OrderPageRepository } from '../ports/OrderPageRepository';

/**
 * Vista minima del puerto que necesita este caso de uso.
 *
 * Declararla localmente mantiene al servicio segregado de cualquier otra
 * operacion que el adaptador de persistencia pueda llegar a exponer.
 */
interface OrderPageReader {
  list(query: PageQuery): Promise<OrderPage>;
}

/**
 * Caso de uso de listado paginado de ordenes.
 *
 * Normaliza el tamano de pagina, valida el cursor opaco antes de tocar la
 * persistencia y delega exactamente una lectura acotada. No existe ninguna
 * ruta de respaldo que lea la coleccion completa: el adaptador debe resolver
 * la pagina mediante una consulta paginada.
 */
export class OrderPageService {
  private static readonly MIN_LIMIT = PAGE_QUERY_CONSTRAINTS.minLimit;
  private static readonly DEFAULT_LIMIT = PAGE_QUERY_CONSTRAINTS.defaultLimit;
  private static readonly MAX_LIMIT = PAGE_QUERY_CONSTRAINTS.maxLimit;
  private static readonly MAX_CURSOR_LENGTH = 1_024;
  private static readonly OPAQUE_CURSOR_PATTERN = /^[A-Za-z0-9_-]+$/;

  private readonly reader: OrderPageReader;

  constructor(repository: OrderPageRepository) {
    this.reader = repository as unknown as OrderPageReader;
  }

  async list(query: PageQuery = {}): Promise<OrderPage> {
    throw new Error('TODO(reto): list');
  }

  private resolveLimit(limit: number | undefined): number {
    throw new Error('TODO(reto): resolveLimit');
  }

  private resolveCursor(cursor: string | undefined): string | undefined {
    throw new Error('TODO(reto): resolveCursor');
  }
}