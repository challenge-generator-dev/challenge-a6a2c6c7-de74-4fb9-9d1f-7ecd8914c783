import { NextFunction, Request, RequestHandler, Response, Router } from 'express';

import { OrdersController } from './OrdersController';

const SERVICE_NAME = 'orders-api';

type OrderOperation = 'create' | 'list' | 'get' | 'update' | 'delete';

type ControllerAction = (
  request: Request,
  response: Response,
  next: NextFunction,
) => unknown;

const ACTION_CANDIDATES: Readonly<Record<OrderOperation, readonly string[]>> = {
  create: ['create', 'createOrder', 'handleCreate', 'createOrderHandler', 'postOrder'],
  list: ['list', 'listOrders', 'handleList', 'listOrdersHandler', 'index'],
  get: ['getById', 'getOrder', 'findById', 'get', 'handleGetById', 'getOrderHandler'],
  update: ['update', 'updateOrder', 'handleUpdate', 'updateOrderHandler', 'putOrder'],
  delete: ['delete', 'remove', 'deleteOrder', 'handleDelete', 'deleteOrderHandler', 'destroy'],
};

const ACTION_PATTERNS: Readonly<Record<OrderOperation, RegExp>> = {
  create: /create|add|post/i,
  list: /list|page|index/i,
  get: /get|find|show|detail/i,
  update: /update|edit|put|patch/i,
  delete: /delete|remove|destroy/i,
};

/**
 * Resuelve la acción del controlador sin acoplar el router a una variante de
 * nombres. El controlador sigue siendo el único responsable de traducir el
 * resultado del caso de uso a una respuesta HTTP.
 */
function resolveControllerAction(
  controller: OrdersController,
  operation: OrderOperation,
): ControllerAction {
  const record = controller as unknown as Record<string, unknown>;
  const prototype = Object.getPrototypeOf(controller) as Record<string, unknown> | null;

  for (const candidate of ACTION_CANDIDATES[operation]) {
    const action = record[candidate];
    if (typeof action === 'function') {
      return (action as ControllerAction).bind(controller);
    }
  }

  const propertyNames = new Set<string>(Object.keys(record));
  if (prototype !== null) {
    for (const name of Object.getOwnPropertyNames(prototype)) {
      propertyNames.add(name);
    }
  }

  const pattern = ACTION_PATTERNS[operation];
  for (const name of propertyNames) {
    if (name === 'constructor' || !pattern.test(name)) {
      continue;
    }
    const action = record[name] ?? prototype?.[name];
    if (typeof action === 'function') {
      return (action as ControllerAction).bind(controller);
    }
  }

  throw new Error(`OrdersController does not expose an action for ${operation}`);
}

/**
 * Express 4 no captura promesas rechazadas automáticamente. Este adaptador
 * entrega cualquier fallo al manejador global sin obligar al controlador a
 * repetir try/catch en cada endpoint.
 */
function toRequestHandler(action: ControllerAction): RequestHandler {
  return (request, response, next) => {
    try {
      const result = action(request, response, next);
      void Promise.resolve(result).catch(next);
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Define el contrato HTTP completo de órdenes. Las rutas son absolutas para
 * que el router pueda montarse directamente en la raíz de la aplicación.
 */
export function createOrdersRouter(controller: OrdersController): Router {
  const router = Router();

  const create = toRequestHandler(resolveControllerAction(controller, 'create'));
  const list = toRequestHandler(resolveControllerAction(controller, 'list'));
  const get = toRequestHandler(resolveControllerAction(controller, 'get'));
  const update = toRequestHandler(resolveControllerAction(controller, 'update'));
  const remove = toRequestHandler(resolveControllerAction(controller, 'delete'));

  router.post('/orders', create);
  router.get('/orders', list);
  router.get('/orders/:id', get);
  router.put('/orders/:id', update);
  router.delete('/orders/:id', remove);

  router.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok', service: SERVICE_NAME });
  });

  return router;
}

export const createOrderRouter = createOrdersRouter;
export const createOrderRoutes = createOrdersRouter;
export const buildOrderRoutes = createOrdersRouter;
export const buildOrdersRouter = createOrdersRouter;
export const orderRoutes = createOrdersRouter;

export function registerOrderRoutes(app: Router, controller: OrdersController): Router {
  app.use(createOrdersRouter(controller));
  return app;
}

export default createOrdersRouter;