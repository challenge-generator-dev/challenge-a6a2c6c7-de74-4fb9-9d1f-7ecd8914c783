/**
 * Puerto de salida para eliminar ordenes.
 *
 * El caso de uso depende de esta abstraccion y nunca de DynamoDB: asi la
 * politica de borrado (validar el identificador y propagar la ausencia) se
 * puede probar sin AWS. La implementacion concreta vive en el adaptador de
 * infraestructura y es la unica que conoce la condicion attribute_exists(PK).
 */
export interface OrderDeletionRepository {
  /**
   * Elimina la orden indicada.
   *
   * Debe lanzar OrderNotFound cuando el identificador no existe y
   * PersistenceUnavailable cuando el almacenamiento no responde. Nunca debe
   * convertir una falla en un exito silencioso: el caso de uso propaga esos
   * errores tal cual hacia el borde HTTP.
   */
  delete(id: string): Promise<void>;
}