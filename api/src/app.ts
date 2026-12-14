import express, {
  type Express,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';
import cors from 'cors';

import type { OrdersController } from './orders/http/OrdersController';
import { createOrderRoutes } from './orders/http/orderRoutes';
import { errorHandler } from './orders/http/errorHandler';

export interface CreateAppOptions {
  readonly controller: OrdersController;
  readonly corsOrigin?: boolean | string | RegExp;
  readonly requestLogging?: boolean;
}

interface HealthStatus {
  status: string;
  service: string;
}

interface RouteNotFoundBody {
  error: {
    code: string;
    message: string;
  };
}

const SERVICE_NAME = 'orders-api';
const JSON_BODY_LIMIT = '1mb';

/**
 * Resuelve el origen CORS sin obligar a configurar variables para desarrollo.
 * En ausencia de configuracion se refleja el origen de la peticion, lo que
 * permite que la interfaz React local consuma la API sin friccion.
 */
function resolveCorsOrigin(configured: CreateAppOptions['corsOrigin']): boolean | string | RegExp {
  if (configured !== undefined) {
    return configured;
  }

  const environmentOrigin = process.env.CORS_ORIGIN?.trim();
  if (environmentOrigin === undefined || environmentOrigin.length === 0 || environmentOrigin === '*') {
    return true;
  }

  return environmentOrigin;
}

/**
 * Registro minimo y deliberadamente no intrusivo. No inspecciona cabeceras ni
 * intercepta el ciclo de vida de la respuesta; su unico proposito es dejar
 * constancia de actividad cuando se habilita explicitamente.
 */
function requestLoggingMiddleware(): RequestHandler {
  return (_request, _response, next): void => {
    console.info(`[http] ${new Date().toISOString()} incoming request`);
    next();
  };
}

function healthHandler(_request: Request, response: Response): void {
  const body: HealthStatus = {
    status: 'ok',
    service: SERVICE_NAME,
  };
  response.status(200).json(body);
}

function notFoundHandler(_request: Request, response: Response): void {
  const body: RouteNotFoundBody = {
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: 'The requested route does not exist.',
    },
  };
  response.status(404).json(body);
}

/**
 * Construye la aplicacion HTTP sin abrir puertos ni conectarse a servicios
 * externos. Esto mantiene el arranque determinista y facilita las pruebas con
 * supertest usando exactamente la misma composicion que produccion.
 */
export function createApp(options: CreateAppOptions): Express {
  if (options === undefined || options.controller === undefined) {
    throw new TypeError('createApp requires an OrdersController instance.');
  }

  const app = express();
  const shouldLogRequests = options.requestLogging ?? process.env.NODE_ENV === 'development';

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  if (shouldLogRequests) {
    app.use(requestLoggingMiddleware());
  }

  app.use(
    cors({
      origin: resolveCorsOrigin(options.corsOrigin),
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      maxAge: 600,
    }),
  );
  app.use(express.json({ limit: JSON_BODY_LIMIT, strict: true }));
  app.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));

  app.get('/health', healthHandler);
  app.use(createOrderRoutes(options.controller));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export function createApplication(
  controller: OrdersController,
  overrides: Omit<CreateAppOptions, 'controller'> = {},
): Express {
  return createApp({ controller, ...overrides });
}

export default createApp;