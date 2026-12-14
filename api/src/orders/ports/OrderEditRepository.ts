import type { Order } from '../domain/models/Order';

/**
 * Puerto de lectura y escritura para los casos de uso de edicion.
 *
 * Separa la recuperacion del agregado de su persistencia para que el nucleo
 * pueda validar transiciones y concurrencia antes de solicitar una escritura.
 * Ningun metodo expone items, claves ni expresiones propias de DynamoDB.
 */
export interface OrderEditRepository {
  /**
   * Recupera la orden con el identificador indicado.
   *
   * Devuelve null cuando no existe; el caso de uso traduce esa ausencia al
   * error de dominio que el borde HTTP convierte en una respuesta 404.
   */
  findById(id: string): Promise<Order | null>;

  /**
   * Persiste una orden previamente validada y versionada.
   *
   * La escritura debe ser condicional: si la orden desaparecio o su version
   * cambio desde la lectura, la promesa debe rechazarse con el conflicto de
   * dominio en lugar de sobrescribir modificaciones ajenas.
   */
  update(order: Order): Promise<void>;
}