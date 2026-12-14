// src/orders/adapters/dynamodb/DynamoDbDocumentClient.ts
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import type { DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient as AwsDynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { getEnv } from '../../../config/env';
import type { AppEnv } from '../../../config/env';

/** Tipo publico del cliente documental que consumen los adaptadores y la composicion. */
export type DynamoDBDocumentClient = AwsDynamoDBDocumentClient;

/** Region por defecto para desarrollo local; en despliegue manda el entorno. */
const DEFAULT_AWS_REGION = 'us-east-1';

export interface DynamoDbCredentials {
  readonly accessKeyId: string;
  readonly secretAccessKey: string;
  readonly sessionToken?: string;
}

export interface DynamoDbClientOverrides {
  readonly region?: string;
  readonly endpoint?: string;
  readonly credentials?: DynamoDbCredentials;
}

function nonBlank(value: string | undefined): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Lee la configuracion validada del entorno sin lanzar. Si algo falla, el
 * cliente se construye con los valores locales y el problema aparece al
 * primer uso real, nunca durante el arranque del proceso.
 */
function readAppEnv(): Partial<AppEnv> {
  try {
    return getEnv();
  } catch {
    return {};
  }
}

function resolveRegion(overrides: DynamoDbClientOverrides, env: Partial<AppEnv>): string {
  return (
    nonBlank(overrides.region) ??
    nonBlank(env.awsRegion) ??
    nonBlank(process.env.AWS_REGION) ??
    nonBlank(process.env.AWS_DEFAULT_REGION) ??
    DEFAULT_AWS_REGION
  );
}

function resolveEndpoint(
  overrides: DynamoDbClientOverrides,
  env: Partial<AppEnv>,
): string | undefined {
  return (
    nonBlank(overrides.endpoint) ??
    nonBlank(env.dynamoDbEndpoint) ??
    nonBlank(process.env.DYNAMODB_ENDPOINT)
  );
}

/**
 * Las credenciales se leen del entorno de ejecucion. Si no hay un par
 * explicito se omite la propiedad para que el SDK use su cadena por defecto
 * (variables de entorno, perfil compartido o rol de la tarea).
 */
function resolveCredentials(overrides: DynamoDbClientOverrides): DynamoDbCredentials | undefined {
  if (overrides.credentials !== undefined) {
    return overrides.credentials;
  }

  const accessKeyId = nonBlank(process.env.AWS_ACCESS_KEY_ID);
  const secretAccessKey = nonBlank(process.env.AWS_SECRET_ACCESS_KEY);
  if (accessKeyId === undefined || secretAccessKey === undefined) {
    return undefined;
  }

  const sessionToken = nonBlank(process.env.AWS_SESSION_TOKEN);
  return sessionToken === undefined
    ? { accessKeyId, secretAccessKey }
    : { accessKeyId, secretAccessKey, sessionToken };
}

/**
 * Construye el cliente documental que consumen los adaptadores.
 *
 * Es una operacion puramente local: no abre conexiones, no crea tablas y no
 * lanza por la ausencia de variables. El endpoint solo se agrega cuando esta
 * definido, lo que permite apuntar a DynamoDB Local en desarrollo y a AWS
 * real en los demas ambientes.
 */
export function createDynamoDbDocumentClient(
  overrides: DynamoDbClientOverrides = {},
): AwsDynamoDBDocumentClient {
  const env = readAppEnv();
  const config: DynamoDBClientConfig = {
    region: resolveRegion(overrides, env),
  };

  const endpoint = resolveEndpoint(overrides, env);
  if (endpoint !== undefined) {
    config.endpoint = endpoint;
  }

  const credentials = resolveCredentials(overrides);
  if (credentials !== undefined) {
    config.credentials = { ...credentials };
  }

  const lowLevelClient = new DynamoDBClient(config);

  return AwsDynamoDBDocumentClient.from(lowLevelClient, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: false,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

/** Alias semantico para composiciones que nombran la construccion como build. */
export const buildDynamoDbDocumentClient = createDynamoDbDocumentClient;

let sharedDocumentClient: AwsDynamoDBDocumentClient | undefined;

/**
 * Cliente compartido de proceso. Se crea de forma perezosa para que importar
 * este modulo nunca tenga efectos de red ni dependa del orden de arranque.
 */
export function getDynamoDbDocumentClient(): AwsDynamoDBDocumentClient {
  if (sharedDocumentClient === undefined) {
    sharedDocumentClient = createDynamoDbDocumentClient();
  }
  return sharedDocumentClient;
}

/** Libera sockets y limpia el singleton; util en pruebas y apagado ordenado. */
export function resetDynamoDbDocumentClient(): void {
  if (sharedDocumentClient !== undefined) {
    sharedDocumentClient.destroy();
    sharedDocumentClient = undefined;
  }
}

export default createDynamoDbDocumentClient;