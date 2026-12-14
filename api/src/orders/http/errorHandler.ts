import { NextFunction, Request, Response } from 'express';
import { InvalidOrderTransition } from '../domain/errors/InvalidOrderTransition';
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';
import { OrderAlreadyExists } from '../domain/errors/OrderAlreadyExists';
import { OrderNotFound } from '../domain/errors/OrderNotFound';
import { OrderWriteConflict } from '../domain/errors/OrderWriteConflict';
import { PersistenceUnavailable } from '../domain/errors/PersistenceUnavailable';
import { ValidationError } from '../domain/errors/ValidationError';

interface ErrorBody {
  error: {
    code: string;
    message: string;
    details?: string[];
  };
}

interface ResolvedHttpError {
  status: number;
  body: ErrorBody;
}

function readMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }
  return fallback;
}

/**
 * Algunas implementaciones de ValidationError exponen los problemas como
 * `issues` o `details`. Se leen de forma defensiva para no acoplar el borde a
 * una firma concreta del error de dominio.
 */
function readDetails(error: unknown): string[] | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }
  const candidate = error as { issues?: unknown; details?: unknown };
  const rawDetails = candidate.issues ?? candidate.details;
  if (!Array.isArray(rawDetails)) {
    return undefined;
  }
  const details = rawDetails.filter((entry): entry is string => typeof entry === 'string');
  return details.length > 0 ? details : undefined;
}

function isMalformedJsonBody(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }
  const candidate = error as SyntaxError & {
    status?: unknown;
    type?: unknown;
    body?: unknown;
  };
  return (
    candidate.status === 400 &&
    (candidate.type === 'entity.parse.failed' || candidate.body !== undefined)
  );
}

function isPayloadTooLarge(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }
  const candidate = error as { type?: unknown; status?: unknown };
  return candidate.type === 'entity.too.large' || candidate.status === 413;
}

function withDetails(body: ErrorBody, error: unknown): ErrorBody {
  const details = readDetails(error);
  if (details !== undefined) {
    body.error.details = details;
  }
  return body;
}

function resolveHttpError(error: unknown): ResolvedHttpError {
  // El orden importa: los errores mas especificos se evaluan antes que sus
  // posibles clases base para conservar el codigo de respuesta correcto.
  if (error instanceof InvalidPageQuery) {
    return {
      status: 400,
      body: withDetails(
        {
          error: {
            code: 'INVALID_PAGE_QUERY',
            message: readMessage(error, 'The pagination query is invalid.'),
          },
        },
        error,
      ),
    };
  }

  if (error instanceof ValidationError) {
    return {
      status: 400,
      body: withDetails(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: readMessage(error, 'The request payload is invalid.'),
          },
        },
        error,
      ),
    };
  }

  if (error instanceof OrderNotFound) {
    return {
      status: 404,
      body: {
        error: {
          code: 'ORDER_NOT_FOUND',
          message: readMessage(error, 'The requested order does not exist.'),
        },
      },
    };
  }

  if (error instanceof OrderAlreadyExists) {
    return {
      status: 409,
      body: {
        error: {
          code: 'ORDER_ALREADY_EXISTS',
          message: readMessage(error, 'An order with the same identifier already exists.'),
        },
      },
    };
  }

  if (error instanceof OrderWriteConflict) {
    return {
      status: 409,
      body: {
        error: {
          code: 'ORDER_WRITE_CONFLICT',
          message: readMessage(
            error,
            'The order was modified by another request. Reload it and retry.',
          ),
        },
      },
    };
  }

  if (error instanceof InvalidOrderTransition) {
    return {
      status: 409,
      body: {
        error: {
          code: 'INVALID_ORDER_TRANSITION',
          message: readMessage(error, 'The requested status transition is not allowed.'),
        },
      },
    };
  }

  if (error instanceof PersistenceUnavailable) {
    // Nunca se devuelve el mensaje original: puede contener detalles del SDK,
    // nombres de tabla o endpoints internos.
    return {
      status: 503,
      body: {
        error: {
          code: 'PERSISTENCE_UNAVAILABLE',
          message: 'The persistence service is temporarily unavailable. Please retry later.',
        },
      },
    };
  }

  if (isMalformedJsonBody(error)) {
    return {
      status: 400,
      body: {
        error: {
          code: 'INVALID_JSON',
          message: 'The request body contains invalid JSON.',
        },
      },
    };
  }

  if (isPayloadTooLarge(error)) {
    return {
      status: 413,
      body: {
        error: {
          code: 'PAYLOAD_TOO_LARGE',
          message: 'The request payload exceeds the allowed size.',
        },
      },
    };
  }

  return {
    status: 500,
    body: {
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred while processing the request.',
      },
    },
  };
}

/**
 * Middleware terminal de Express. Traduce errores de dominio a respuestas
 * estables y evita filtrar trazas, nombres de clases del SDK o credenciales.
 */
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  const resolved = resolveHttpError(error);
  if (resolved.status === 500) {
    const safeError =
      error instanceof Error ? { name: error.name, message: error.message } : { error };
    console.error('[orders-api] Unhandled request error', safeError);
  }

  res.status(resolved.status).json(resolved.body);
}

/** Respuesta uniforme para rutas no registradas. */
export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `No route matches ${req.method} ${req.originalUrl}.`,
    },
  });
}

export default errorHandler;