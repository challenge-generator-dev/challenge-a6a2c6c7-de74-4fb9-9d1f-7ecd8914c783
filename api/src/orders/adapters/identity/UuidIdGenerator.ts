import { randomUUID } from 'node:crypto';
import { IdGenerator } from '../../ports/IdGenerator';

/**
 * Adaptador de salida que implementa el puerto IdGenerator con el generador
 * criptografico de Node.js.
 *
 * El dominio depende del puerto, no de la funcion concreta: por eso la fuente
 * de aleatoriedad se puede sustituir en pruebas sin tocar los casos de uso.
 * El valor entregado siempre es un UUID version 4 en minusculas, apto para
 * componer claves como ORDER#<id> sin caracteres problematicos.
 */

const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class UuidIdGenerator implements IdGenerator {
  private readonly randomUuid: () => string;

  constructor(randomUuid: () => string = randomUUID) {
    this.randomUuid = randomUuid;
  }

  generate(): string {
    const value = this.randomUuid();

    if (typeof value !== 'string' || !UUID_V4_PATTERN.test(value)) {
      throw new Error('UuidIdGenerator produced an invalid UUID v4 value');
    }

    return value.toLowerCase();
  }
}

/** Valida de forma local un identificador antes de usarlo como clave. */
export function isGeneratedUuid(value: string): boolean {
  return typeof value === 'string' && UUID_V4_PATTERN.test(value);
}