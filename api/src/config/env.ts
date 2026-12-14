// src/config/env.ts
/**
 * Configuracion del entorno de ejecucion del servicio de ordenes.
 *
 * Este modulo nunca lanza al importarse: el servicio debe poder arrancar en
 * local aunque falten variables. Los valores no secretos tienen un valor por
 * defecto y la validacion estricta se ejecuta bajo demanda, en el primer uso
 * real de la dependencia que los necesita.
 */

export interface AppEnv {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
  readonly defaultPageSize: number;
  readonly maxPageSize: number;
}

export interface EnvIssue {
  readonly variable: string;
  readonly message: string;
}

export const ENV_DEFAULTS = {
  nodeEnv: 'development',
  port: 3000,
  awsRegion: 'us-east-1',
  ordersTableName: 'orders',
  defaultPageSize: 20,
  maxPageSize: 100,
} as const;

const TABLE_NAME_PATTERN = /^[a-zA-Z0-9_.-]{3,255}$/;
const REGION_PATTERN = /^[a-z]{2}(-gov)?-[a-z]+-\d$/;

let cachedEnv: AppEnv | undefined;

function readRaw(name: string): string | undefined {
  const value = process.env[name];
  if (value === undefined) {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}

function parsePort(raw: string | undefined): number {
  if (raw === undefined) {
    return ENV_DEFAULTS.port;
  }
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65_535) {
    return ENV_DEFAULTS.port;
  }
  return parsed;
}

/**
 * Devuelve la configuracion resolviendo valores por defecto locales.
 * El resultado se memoriza para que todos los adaptadores compartan la misma
 * vista del entorno durante el ciclo de vida del proceso.
 */
export function getEnv(): AppEnv {
  if (cachedEnv !== undefined) {
    return cachedEnv;
  }

  const endpoint = readRaw('DYNAMODB_ENDPOINT');
  cachedEnv = {
    nodeEnv: readRaw('NODE_ENV') ?? ENV_DEFAULTS.nodeEnv,
    port: parsePort(readRaw('PORT')),
    awsRegion: readRaw('AWS_REGION') ?? ENV_DEFAULTS.awsRegion,
    ordersTableName: readRaw('ORDERS_TABLE_NAME') ?? ENV_DEFAULTS.ordersTableName,
    ...(endpoint === undefined ? {} : { dynamoDbEndpoint: endpoint }),
    defaultPageSize: ENV_DEFAULTS.defaultPageSize,
    maxPageSize: ENV_DEFAULTS.maxPageSize,
  };
  return cachedEnv;
}

/** Alias semantico para las composiciones que prefieren un verbo de carga. */
export function loadEnv(): AppEnv {
  return getEnv();
}

/**
 * Valida la configuracion sin efectos secundarios. El adaptador de DynamoDB
 * puede invocarla antes de crear su cliente y decidir si degrada a 503.
 */
export function validateEnv(env: AppEnv = getEnv()): EnvIssue[] {
  const issues: EnvIssue[] = [];

  if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65_535) {
    issues.push({ variable: 'PORT', message: 'must be an integer between 1 and 65535' });
  }

  if (!REGION_PATTERN.test(env.awsRegion)) {
    issues.push({ variable: 'AWS_REGION', message: 'must look like a valid AWS region, for example us-east-1' });
  }

  if (!TABLE_NAME_PATTERN.test(env.ordersTableName)) {
    issues.push({
      variable: 'ORDERS_TABLE_NAME',
      message: 'must contain 3 to 255 characters using letters, digits, dots, dashes or underscores',
    });
  }

  if (env.dynamoDbEndpoint !== undefined) {
    try {
      const parsed = new URL(env.dynamoDbEndpoint);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        issues.push({ variable: 'DYNAMODB_ENDPOINT', message: 'must use http or https' });
      }
    } catch {
      issues.push({ variable: 'DYNAMODB_ENDPOINT', message: 'must be a valid absolute URL' });
    }
  }

  if (env.defaultPageSize < 1 || env.maxPageSize < env.defaultPageSize) {
    issues.push({ variable: 'PAGE_SIZE', message: 'default page size must be positive and not exceed the maximum' });
  }

  return issues;
}

/**
 * Variante estricta pensada para el primer uso, nunca para el arranque.
 * Permite fallar con un mensaje accionable cuando ya se va a tocar AWS.
 */
export function assertValidEnv(env: AppEnv = getEnv()): AppEnv {
  const issues = validateEnv(env);
  if (issues.length > 0) {
    const detail = issues.map((issue) => `${issue.variable}: ${issue.message}`).join('; ');
    throw new Error(`Invalid environment configuration: ${detail}`);
  }
  return env;
}

/** Util para pruebas que modifican process.env entre casos. */
export function resetEnvCache(): void {
  cachedEnv = undefined;
}

/**
 * Vista materializada del entorno para importaciones directas. Se resuelve una
 * sola vez al cargar el modulo y nunca lanza: los valores faltantes caen en
 * ENV_DEFAULTS y la validacion estricta queda en assertValidEnv.
 */
export const env: AppEnv = getEnv();