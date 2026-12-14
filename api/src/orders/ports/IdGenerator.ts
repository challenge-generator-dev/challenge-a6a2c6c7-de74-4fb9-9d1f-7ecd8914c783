/**
 * Puerto de generacion de identificadores del nucleo.
 *
 * Los casos de uso dependen de este contrato en lugar de importar una
 * libreria concreta de UUID. El adaptador de infraestructura puede usar el
 * generador de la plataforma, una secuencia o un doble determinista en las
 * pruebas sin modificar las reglas de negocio.
 */
export interface IdGenerator {
  /**
   * Devuelve un identificador unico y no vacio para una nueva orden.
   * La implementacion no debe depender del estado de la orden.
   */
  generate(): string;
}

/** Alias semantico para adaptadores que nombran el rol como puerto de salida. */
export type IdGeneratorPort = IdGenerator;