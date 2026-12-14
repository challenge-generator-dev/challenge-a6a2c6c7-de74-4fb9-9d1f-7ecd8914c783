import type { Order } from '../domain/models/Order';

/**
 * Puerto de persistencia para la creacion de ordenes.
 *
 * El contrato recibe una Order ya validada y con sus invariantes asignados:
 * identificador, total, estado inicial, version y marcas de tiempo. La
 * implementacion concreta decide como traducirla a su modelo de almacenamiento
 * sin filtrar ese detalle hacia el nucleo.
 *
 * Una escritura que no pueda completarse debe rechazar la promesa con el error
 * de dominio correspondiente; nunca debe informar exito de forma silenciosa.
 */
export interface OrderCreationRepository {
  /**
   * Persiste una orden nueva de manera atomica.
   *
   * La implementacion debe impedir que una orden existente sea reemplazada por
   * otra con el mismo identificador y debe preservar la Order recibida como
   * unica fuente de los datos escritos.
   */
  save(order: Order): Promise<void>;
}