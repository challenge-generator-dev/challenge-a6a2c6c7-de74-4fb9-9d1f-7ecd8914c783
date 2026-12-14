import { OrderPage } from '../domain/models/OrderPage';
import { PageQuery } from '../domain/models/PageQuery';

/**
 * Puerto de salida para el listado paginado de ordenes.
 *
 * El nucleo entrega una consulta ya validada y acotada (limite entre 1 y 100
 * y cursor opaco con sintaxis comprobada). La implementacion debe respetar
 * ese contrato usando exclusivamente una operacion Query sobre el indice de
 * ordenes; el puerto no expone ninguna operacion tipo Scan ni lecturas
 * completas de respaldo, de modo que una implementacion que las use rompa la
 * frontera en lugar de pasar desapercibida.
 */
export interface OrderPageRepository {
  /**
   * Devuelve una pagina estable de ordenes y, cuando hay mas resultados, el
   * cursor opaco para continuar desde la posicion exacta. Si no hay pagina
   * siguiente, nextCursor debe omitirse.
   */
  list(query: PageQuery): Promise<OrderPage>;
}