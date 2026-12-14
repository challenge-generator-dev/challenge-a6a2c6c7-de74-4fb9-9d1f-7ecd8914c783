import type { Express } from 'express';

import { createApp } from './app';
import { env } from './config/env';
import {
  buildOrdersController,
  type OrdersRuntimeConfig,
} from './orders/composition/ordersComposition';
import type { OrdersController } from './orders/http/OrdersController';

/**
 * Modulo raiz de la aplicacion.
 *
 * Aunque el reto usa Express y no un framework con modulos declarativos, este
 * archivo cumple el mismo rol de composition root: resuelve la configuracion,
 * construye el controlador con sus adaptadores y entrega una aplicacion HTTP
 * lista para ser montada en un servidor. Mantener esta responsabilidad fuera
 * de main permite probar el borde HTTP sin abrir puertos.
 */
export interface AppModule {
  readonly app: Express;
  readonly controller: OrdersController;
}

export interface AppModuleOptions {
  /**
   * Permite inyectar un controlador ya construido en pruebas. Cuando se omite,
   * el modulo crea el grafo real de ordenes a partir del entorno.
   */
  readonly controller?: OrdersController;
  /**
   * Sobrescribe la configuracion de infraestructura. Los valores ausentes se
   * completan con la configuracion validada de env.ts.
   */
  readonly runtimeConfig?: OrdersRuntimeConfig;
}

function resolveRuntimeConfig(overrides?: OrdersRuntimeConfig): OrdersRuntimeConfig {
  const resolved: {
    awsRegion: string;
    ordersTableName: string;
    dynamoDbEndpoint?: string;
  } = {
    awsRegion: overrides?.awsRegion ?? overrides?.region ?? env.awsRegion,
    ordersTableName:
      overrides?.ordersTableName ?? overrides?.tableName ?? env.ordersTableName,
  };

  const endpoint = overrides?.dynamoDbEndpoint ?? overrides?.endpoint ?? env.dynamoDbEndpoint;
  if (endpoint !== undefined && endpoint.trim().length > 0) {
    resolved.dynamoDbEndpoint = endpoint.trim();
  }

  if (overrides?.documentClient !== undefined) {
    return { ...resolved, documentClient: overrides.documentClient };
  }

  return resolved;
}

/**
 * Construye el modulo completo sin realizar conexiones de red. El cliente de
 * DynamoDB se crea de forma perezosa dentro de la composicion de ordenes, por
 * lo que la aplicacion puede arrancar aunque el servicio local no este activo.
 */
export function createAppModule(options: AppModuleOptions = {}): AppModule {
  const controller =
    options.controller ?? buildOrdersController(resolveRuntimeConfig(options.runtimeConfig));

  return {
    app: createApp({ controller }),
    controller,
  };
}

/** Atajo para consumidores que solo necesitan la instancia de Express. */
export function createHttpApp(options: AppModuleOptions = {}): Express {
  return createAppModule(options).app;
}