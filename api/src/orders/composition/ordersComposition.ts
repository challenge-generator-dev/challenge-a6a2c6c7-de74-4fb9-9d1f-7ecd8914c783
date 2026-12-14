import { Router } from 'express';

import { getEnv } from '../../config/env';
import { createDynamoDbDocumentClient } from '../adapters/dynamodb/DynamoDbDocumentClient';
import type { DynamoDBDocumentClient } from '../adapters/dynamodb/DynamoDbDocumentClient';
import { DynamoOrderCreator } from '../adapters/dynamodb/DynamoOrderCreator';
import { DynamoOrderDeleter } from '../adapters/dynamodb/DynamoOrderDeleter';
import { DynamoOrderEditorRepository } from '../adapters/dynamodb/DynamoOrderEditorRepository';
import { DynamoOrderPageRepository } from '../adapters/dynamodb/DynamoOrderPageRepository';
import { UuidIdGenerator } from '../adapters/identity/UuidIdGenerator';
import { SystemClock } from '../adapters/time/SystemClock';
import { OrderCreator } from '../core/OrderCreator';
import { OrderDeleter } from '../core/OrderDeleter';
import { OrderEditor } from '../core/OrderEditor';
import { OrderPageService } from '../core/OrderPageService';
import { createOrdersRouter } from '../http/orderRoutes';
import { OrdersController } from '../http/OrdersController';
import type { Clock } from '../ports/Clock';
import type { IdGenerator } from '../ports/IdGenerator';
import type { OrderCreationRepository } from '../ports/OrderCreationRepository';
import type { OrderDeletionRepository } from '../ports/OrderDeletionRepository';
import type { OrderEditRepository } from '../ports/OrderEditRepository';
import type { OrderPageRepository } from '../ports/OrderPageRepository';

const SERVICE_NAME = 'orders-api';

export interface OrdersRuntimeConfig {
  readonly awsRegion?: string;
  readonly region?: string;
  readonly ordersTableName?: string;
  readonly tableName?: string;
  readonly dynamoDbEndpoint?: string;
  readonly endpoint?: string;
  readonly documentClient?: DynamoDBDocumentClient;
}

export interface OrdersComposition {
  readonly router: Router;
  readonly controller: OrdersController;
  readonly documentClient: DynamoDBDocumentClient;
  readonly orderCreationRepository: OrderCreationRepository;
  readonly orderEditRepository: OrderEditRepository;
  readonly orderDeletionRepository: OrderDeletionRepository;
  readonly orderPageRepository: OrderPageRepository;
  readonly idGenerator: IdGenerator;
  readonly clock: Clock;
  readonly orderCreator: OrderCreator;
  readonly orderEditor: OrderEditor;
  readonly orderDeleter: OrderDeleter;
  readonly orderPageService: OrderPageService;
}

interface ResolvedRuntimeConfig {
  readonly region: string;
  readonly tableName: string;
  readonly endpoint?: string;
  readonly documentClient?: DynamoDBDocumentClient;
}

function firstNonBlank(...values: ReadonlyArray<string | undefined>): string | undefined {
  for (const value of values) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return undefined;
}

/**
 * Resuelve la configuracion combinando lo recibido por parametro con los
 * valores validados del entorno. Nunca toca la red ni falla por ausencia.
 */
function resolveRuntimeConfig(config: OrdersRuntimeConfig): ResolvedRuntimeConfig {
  const env = getEnv();

  const region = firstNonBlank(config.awsRegion, config.region) ?? env.awsRegion;
  const tableName = firstNonBlank(config.ordersTableName, config.tableName) ?? env.ordersTableName;
  const endpoint = firstNonBlank(config.dynamoDbEndpoint, config.endpoint) ?? env.dynamoDbEndpoint;

  return { region, tableName, endpoint, documentClient: config.documentClient };
}

/**
 * Entrega el cliente inyectado si existe; si no, construye uno local. La
 * construccion del SDK es sincrona y no abre conexiones durante el arranque.
 */
function createDocumentClient(config: ResolvedRuntimeConfig): DynamoDBDocumentClient {
  if (config.documentClient !== undefined) {
    return config.documentClient;
  }
  return createDynamoDbDocumentClient({ region: config.region, endpoint: config.endpoint });
}

/**
 * Composition root de órdenes. Es el único punto que conoce los adaptadores
 * concretos y los conecta con los puertos del núcleo. No ejecuta Scan, no crea
 * tablas y no espera disponibilidad de DynamoDB durante el arranque.
 */
export function createOrdersComposition(config: OrdersRuntimeConfig = {}): OrdersComposition & Router {
  const runtimeConfig = resolveRuntimeConfig(config);
  const documentClient = createDocumentClient(runtimeConfig);
  const resolvedTableName = runtimeConfig.tableName;

  const orderCreationRepository: OrderCreationRepository = new DynamoOrderCreator(
    documentClient,
    resolvedTableName,
  );
  const orderEditRepository: OrderEditRepository = new DynamoOrderEditorRepository(
    documentClient,
    resolvedTableName,
  );
  const orderDeletionRepository: OrderDeletionRepository = new DynamoOrderDeleter(
    documentClient,
    resolvedTableName,
  );
  const orderPageRepository: OrderPageRepository = new DynamoOrderPageRepository(
    documentClient,
    resolvedTableName,
  );

  const idGenerator: IdGenerator = new UuidIdGenerator();
  const clock: Clock = new SystemClock();

  const orderCreator = new OrderCreator(orderCreationRepository, idGenerator, clock);
  const orderEditor = new OrderEditor(orderEditRepository, clock);
  const orderDeleter = new OrderDeleter(orderDeletionRepository);
  const orderPageService = new OrderPageService(orderPageRepository);

  const controller = new OrdersController(
    orderCreator,
    orderEditor,
    orderDeleter,
    orderPageService,
  );

  const ordersRouter = createOrdersRouter(controller);
  const router = Router();

  router.use(ordersRouter);
  router.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok', service: SERVICE_NAME });
  });

  const composition: OrdersComposition = {
    router,
    controller,
    documentClient,
    orderCreationRepository,
    orderEditRepository,
    orderDeletionRepository,
    orderPageRepository,
    idGenerator,
    clock,
    orderCreator,
    orderEditor,
    orderDeleter,
    orderPageService,
  };

  return Object.assign(router, composition);
}

export function createOrdersController(config: OrdersRuntimeConfig = {}): OrdersController {
  return createOrdersComposition(config).controller;
}

export default createOrdersComposition;