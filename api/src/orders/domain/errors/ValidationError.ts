/** Mensaje estable para respuestas que no quieran exponer detalles internos. */
export const DEFAULT_VALIDATION_MESSAGE = 'The provided order data is invalid.';

/** Código estable, útil para clientes y para pruebas de contrato. */
export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

function normalizeIssues(issues: readonly string[]): string[] {
  const normalized: string[] = [];

  for (const issue of issues) {
    if (typeof issue !== 'string') {
      continue;
    }
    const message = issue.trim();
    if (message.length > 0 && !normalized.includes(message)) {
      normalized.push(message);
    }
  }

  return normalized;
}

/**
 * Error de dominio para entradas que violan las reglas de una orden.
 *
 * Acepta tanto un mensaje como una colección de problemas para que los casos
 * de uso puedan lanzarlo de forma uniforme. La capa HTTP decide qué parte del
 * detalle es segura de exponer; el núcleo no conoce estados HTTP.
 */
export class ValidationError extends Error {
  public readonly code = VALIDATION_ERROR_CODE;
  public readonly issues: readonly string[];

  constructor(
    messageOrIssues: string | readonly string[] = DEFAULT_VALIDATION_MESSAGE,
    issues: readonly string[] = [],
  ) {
    const message =
      typeof messageOrIssues === 'string'
        ? messageOrIssues
        : DEFAULT_VALIDATION_MESSAGE;

    super(message);

    this.name = 'ValidationError';
    this.issues = normalizeIssues(
      typeof messageOrIssues === 'string' ? issues : messageOrIssues,
    );

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace?.(this, new.target);
  }

  /** Construye el error a partir de los problemas detectados por validadores. */
  static fromIssues(
    issues: readonly string[],
    message: string = DEFAULT_VALIDATION_MESSAGE,
  ): ValidationError {
    return new ValidationError(message, normalizeIssues(issues));
  }

  /** Indica si el error contiene detalles accionables para el cliente. */
  get hasIssues(): boolean {
    return this.issues.length > 0;
  }

  /** Representación serializable sin stack ni propiedades internas de Error. */
  toJSON(): {
    code: string;
    message: string;
    issues: readonly string[];
  } {
    return {
      code: this.code,
      message: this.message,
      issues: this.issues,
    };
  }
}