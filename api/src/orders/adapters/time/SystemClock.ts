import { Clock } from '../../ports/Clock';

/**
 * Adaptador de salida que implementa el puerto Clock con la hora UTC del
 * sistema.
 *
 * JavaScript representa un Date como un instante absoluto; al convertirlo con
 * toISOString se obtiene la representacion UTC estable que el dominio guarda en
 * createdAt y updatedAt. Aislar esta lectura permite que los casos de uso sean
 * deterministas en pruebas: basta con sustituir el reloj por un doble fijo.
 */

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }

  /** Devuelve el instante actual formateado como ISO-8601 en UTC. */
  nowUtcIso(): string {
    return this.now().toISOString();
  }
}

/** Convierte una fecha al formato ISO-8601 usado por los bordes del sistema. */
export function toUtcIsoString(value: Date): string {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    throw new TypeError('SystemClock requires a valid Date to format as UTC');
  }
  return value.toISOString();
}