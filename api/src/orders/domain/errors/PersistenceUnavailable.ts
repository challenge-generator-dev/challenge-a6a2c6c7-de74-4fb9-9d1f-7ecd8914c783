/**
 * Error de dominio que oculta fallos tecnicos del SDK de DynamoDB.
 *
 * El adaptador traduce aqui cualquier excepcion del cliente (timeouts,
 * credenciales invalidas, throttling, tabla ausente) para que el nucleo y el
 * borde HTTP trabajen con una sola categoria de fallo: persistencia no
 * disponible. La causa original se conserva unicamente para logs internos.
 */

/** Datos opcionales del fallo; nunca se exponen al cliente HTTP. */
export interface PersistenceUnavailableOptions {
  readonly cause?: unknown;
  readonly operation?: string;
}

export class PersistenceUnavailable extends Error {
  /** Codigo estable para que el manejador HTTP responda 503 de forma uniforme. */
  readonly code = 'PERSISTENCE_UNAVAILABLE' as const;
  /** Operacion que fallaba: create, read, update, delete o list. */
  readonly operation?: string;
  /** Excepcion original del SDK; no debe serializarse hacia el exterior. */
  readonly cause?: unknown;

  constructor(message?: string, options: PersistenceUnavailableOptions = {}) {
    super(message ?? 'Order persistence is temporarily unavailable');
    this.name = 'PersistenceUnavailable';
    this.operation = options.operation;
    this.cause = options.cause;

    // Garantiza instanceof aunque el codigo se transpile a un target antiguo.
    Object.setPrototypeOf(this, new.target.prototype);
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, PersistenceUnavailable);
    }
  }

  /** Construye el error a partir de una excepcion tecnica del adaptador. */
  static fromCause(cause: unknown, operation?: string): PersistenceUnavailable {
    return new PersistenceUnavailable(undefined, { cause, operation });
  }

  /** True cuando el adaptador adjunto la excepcion original del SDK. */
  hasCause(): boolean {
    return this.cause !== undefined;
  }

  /** Descripcion corta y segura para logs estructurados. */
  describeCause(): string {
    if (this.cause === undefined) {
      return 'no underlying cause';
    }
    if (this.cause instanceof Error) {
      return `${this.cause.name}: ${this.cause.message}`;
    }
    return String(this.cause);
  }

  /** Forma serializable sin filtrar la causa tecnica ni el nombre de la tabla. */
  toJSON(): { name: string; code: string; message: string; operation?: string } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.operation !== undefined ? { operation: this.operation } : {}),
    };
  }
}