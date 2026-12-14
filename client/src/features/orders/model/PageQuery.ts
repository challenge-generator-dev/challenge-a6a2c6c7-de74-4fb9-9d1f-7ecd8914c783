export interface PageQuery {
  limit?: number;
  cursor?: string;
}

export type PageQueryField = keyof PageQuery;

export interface PageQueryValidationIssue {
  field: PageQueryField;
  message: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isPageQuery(value: unknown): value is PageQuery {
  if (!isRecord(value)) {
    return false;
  }

  return (
    (value.limit === undefined || typeof value.limit === 'number') &&
    (value.cursor === undefined || typeof value.cursor === 'string')
  );
}

export function validatePageQuery(
  query: PageQuery,
): PageQueryValidationIssue[] {
  const issues: PageQueryValidationIssue[] = [];

  if (
    query.limit !== undefined &&
    (!Number.isInteger(query.limit) || query.limit < 1)
  ) {
    issues.push({
      field: 'limit',
      message: 'El tamaño de página debe ser un entero positivo.',
    });
  }

  if (query.cursor !== undefined && query.cursor.trim().length === 0) {
    issues.push({
      field: 'cursor',
      message: 'El cursor no puede ser una cadena vacía.',
    });
  }

  return issues;
}

export function buildPageQueryParams(query: PageQuery): URLSearchParams {
  const params = new URLSearchParams();

  if (query.limit !== undefined) {
    params.set('limit', String(query.limit));
  }

  if (query.cursor !== undefined && query.cursor.length > 0) {
    params.set('cursor', query.cursor);
  }

  return params;
}