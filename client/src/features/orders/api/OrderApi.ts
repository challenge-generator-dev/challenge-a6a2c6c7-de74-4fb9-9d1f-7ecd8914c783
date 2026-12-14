import type { CreateOrderInput } from '../model/CreateOrderInput';
import type { Order } from '../model/Order';
import type { OrderPage } from '../model/OrderPage';
import type { PageQuery } from '../model/PageQuery';
import type { UpdateOrderInput } from '../model/UpdateOrderInput';

/**
 * Resultado de una eliminación confirmada por el servidor.
 * Forma compartida con el contrato HTTP: la operación es idempotente
 * e informa si la orden existía al momento de borrarla.
 */
export interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

/**
 * Puerto de acceso a las órdenes desde la interfaz de usuario.
 *
 * Los hooks dependen de este contrato y nunca de fetch, de URLs ni de
 * detalles de transporte: así el estado de React se prueba con promesas
 * controladas y el adaptador HTTP se intercambia sin tocar componentes.
 */
export interface OrderApi {
  /** Crea una orden y devuelve la versión confirmada por el servidor. */
  create(input: CreateOrderInput): Promise<Order>;

  /** Obtiene una orden por su identificador. */
  getById(id: string): Promise<Order>;

  /**
   * Lista una página de órdenes.
   * El cursor pertenece al servidor: la interfaz no filtra en memoria.
   */
  list(query?: PageQuery): Promise<OrderPage>;

  /**
   * Actualiza una orden usando su versión esperada.
   * Si el servidor detecta un conflicto, la promesa se rechaza y la
   * interfaz conserva la última orden confirmada.
   */
  update(id: string, input: UpdateOrderInput): Promise<Order>;

  /** Elimina una orden y devuelve la confirmación de la operación. */
  delete(id: string): Promise<DeleteOrderResult>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Valida la forma del resultado de borrado antes de confiar en él. */
export function isDeleteOrderResult(
  value: unknown,
): value is DeleteOrderResult {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.id === 'string' && typeof value.deleted === 'boolean';
}

/**
 * Type guard para verificar que un objeto cumple el puerto completo.
 * Útil al inyectar el adaptador HTTP en el contexto de los hooks.
 */
export function isOrderApi(value: unknown): value is OrderApi {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.create === 'function' &&
    typeof value.getById === 'function' &&
    typeof value.list === 'function' &&
    typeof value.update === 'function' &&
    typeof value.delete === 'function'
  );
}