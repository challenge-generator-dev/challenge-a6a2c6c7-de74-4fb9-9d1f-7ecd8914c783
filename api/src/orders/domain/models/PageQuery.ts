/**
 * Consulta de paginacion del listado de ordenes.
 *
 * El cursor es opaco para el cliente: viaja como base64url y solo el servidor
 * conoce su contenido. El adaptador puede usarlo para transportar la posicion
 * estable dentro del indice sin exponer detalles de DynamoDB.
 */

export interface PageQuery {
  limit?: number;
  cursor?: string;
}

export interface NormalizedPageQuery {
  readonly limit: number;
  readonly cursor?: string;
}

export interface PageCursor {
  readonly createdAt: string;
  readonly id: string;
}

export const PAGE_QUERY_CONSTRAINTS = {
  minLimit: 1,
  defaultLimit: 20,
  maxLimit: 100,
  maxCursorLength: 2_048,
} as const;

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Aplica valores por defecto y limites sin lanzar. Los valores invalidos se
 * corrigen al rango permitido; la validacion estricta vive en la funcion
 * validatePageQuery para que el borde pueda responder 400 si lo prefiere.
 */
export function normalizePageQuery(query: PageQuery = {}): NormalizedPageQuery {
  let limit: number = PAGE_QUERY_CONSTRAINTS.defaultLimit;

  if (typeof query.limit === 'number' && Number.isFinite(query.limit)) {
    limit = Math.min(
      Math.max(Math.trunc(query.limit), PAGE_QUERY_CONSTRAINTS.minLimit),
      PAGE_QUERY_CONSTRAINTS.maxLimit,
    );
  }

  const cursor = typeof query.cursor === 'string' ? query.cursor.trim() : '';
  return cursor.length > 0 ? { limit, cursor } : { limit };
}

/** Valida tipos, rango de pagina y forma base64url del cursor opaco. */
export function validatePageQuery(value: unknown): string[] {
  if (!isRecord(value)) {
    return ['query must be an object'];
  }

  const issues: string[] = [];

  if (value.limit !== undefined) {
    if (
      typeof value.limit !== 'number' ||
      !Number.isInteger(value.limit) ||
      value.limit < PAGE_QUERY_CONSTRAINTS.minLimit ||
      value.limit > PAGE_QUERY_CONSTRAINTS.maxLimit
    ) {
      issues.push(
        `limit must be an integer between ${PAGE_QUERY_CONSTRAINTS.minLimit} and ${PAGE_QUERY_CONSTRAINTS.maxLimit}`,
      );
    }
  }

  if (value.cursor !== undefined) {
    if (typeof value.cursor !== 'string' || value.cursor.trim().length === 0) {
      issues.push('cursor must be a non-empty string when provided');
    } else if (value.cursor.length > PAGE_QUERY_CONSTRAINTS.maxCursorLength) {
      issues.push(`cursor must not exceed ${PAGE_QUERY_CONSTRAINTS.maxCursorLength} characters`);
    } else if (!BASE64URL_PATTERN.test(value.cursor.trim())) {
      issues.push('cursor must be a valid base64url token');
    }
  }

  return issues;
}

/** Codifica una posicion estable como cursor opaco base64url. */
export function encodePageCursor(cursor: PageCursor): string {
  if (cursor.id.trim().length === 0 || cursor.createdAt.trim().length === 0) {
    throw new TypeError('A page cursor requires non-empty createdAt and id values');
  }
  const payload = JSON.stringify({ createdAt: cursor.createdAt, id: cursor.id });
  return Buffer.from(payload, 'utf8').toString('base64url');
}

/**
 * Decodifica un cursor recibido. Devuelve undefined cuando el token es
 * invalido para que la capa de aplicacion lo traduzca a InvalidPageQuery.
 */
export function decodePageCursor(cursor: string): PageCursor | undefined {
  const normalized = cursor.trim();
  if (
    normalized.length === 0 ||
    normalized.length > PAGE_QUERY_CONSTRAINTS.maxCursorLength ||
    !BASE64URL_PATTERN.test(normalized)
  ) {
    return undefined;
  }

  try {
    const payload: unknown = JSON.parse(Buffer.from(normalized, 'base64url').toString('utf8'));
    if (!isRecord(payload)) {
      return undefined;
    }
    if (typeof payload.createdAt !== 'string' || Number.isNaN(Date.parse(payload.createdAt))) {
      return undefined;
    }
    if (typeof payload.id !== 'string' || payload.id.trim().length === 0) {
      return undefined;
    }
    return { createdAt: payload.createdAt, id: payload.id };
  } catch {
    return undefined;
  }
}

export function isPageQuery(value: unknown): value is PageQuery {
  return validatePageQuery(value).length === 0;
}