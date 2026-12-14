/**
 * Representaciones de tiempo admitidas por el puerto.
 *
 * El nucleo normaliza la lectura a una marca ISO-8601 antes de incorporarla a
 * una orden. Mantener esa conversion fuera del puerto permite que los dobles de
 * prueba expresen el instante de la forma mas clara para cada escenario.
 */
export type ClockReading = Date | string | number;

/**
 * Puerto de salida para consultar el instante actual.
 *
 * Los casos de uso dependen de esta abstraccion en lugar de invocar
 * directamente new Date() o Date.now(). De ese modo createdAt y updatedAt
 * pueden fijarse en pruebas, y las verificaciones de concurrencia y del ciclo
 * de vida no dependen del reloj real del proceso.
 */
export interface Clock {
  /** Devuelve el instante actual en una representacion normalizable. */
  now(): ClockReading;
}