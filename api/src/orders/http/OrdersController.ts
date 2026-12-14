import type { NextFunction, Request, Response } from 'express';
import { OrderCreator } from '../core/OrderCreator';
import { OrderEditor } from '../core/OrderEditor';
import { OrderDeleter } from '../core/OrderDeleter';
import { OrderPageService } from '../core/OrderPageService';
import type { Order } from '../domain/models/Order';
import { parseCreateOrderInput } from '../domain/models/CreateOrderInput';
import { parseUpdateOrderInput } from '../domain/models/UpdateOrderInput';
import { validatePageQuery, type PageQuery } from '../domain/models/PageQuery';
import type { OrderPage } from '../domain/models/OrderPage';
import { ValidationError } from '../domain/errors/ValidationError';
import { InvalidPageQuery } from '../domain/errors/InvalidPageQuery';

const SERVICE_NAME = 'orders-service';
const ORDER_ID_MAX_LENGTH = 256;

interface DeleteOrderResult {
  id: string;
  deleted: boolean;
}

interface HealthStatus {
  status: string;
  service: string;
}

/**
 * Borde HTTP del CRUD de ordenes.
 *
 * No contiene reglas de negocio ni conoce DynamoDB: traduce la peticion al
 * contrato de cada caso de uso, delega en el nucleo y serializa la respuesta.
 * Los errores se delegan al middleware errorHandler para centralizar el mapeo
 * de estado HTTP en un solo lugar.
 */
export class OrdersController {
  constructor(
    private readonly orderCreator: OrderCreator,
    private readonly orderEditor: OrderEditor,
    private readonly orderDeleter: OrderDeleter,
    private readonly orderPageService: OrderPageService,
  ) {}

  async createOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const parsed = parseCreateOrderInput(request.body);
      if (!parsed.ok) {
        throw new ValidationError(parsed.issues);
      }

      const order: Order = await this.orderCreator.create(parsed.value);
      response.status(201).json(order);
    });
  }

  async listOrders(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const query = this.readPageQuery(request);
      const page: OrderPage = await this.orderPageService.list(query);
      response.status(200).json(page);
    });
  }

  async getOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      const order: Order = await this.orderEditor.getById(id);
      response.status(200).json(order);
    });
  }

  async updateOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      const parsed = parseUpdateOrderInput(request.body);
      if (!parsed.ok) {
        throw new ValidationError(parsed.issues);
      }

      const order: Order = await this.orderEditor.update(id, parsed.value);
      response.status(200).json(order);
    });
  }

  async deleteOrder(request: Request, response: Response, next?: NextFunction): Promise<void> {
    await this.execute(next, async () => {
      const id = this.readOrderId(request.params?.id);
      await this.orderDeleter.delete(id);
      const result: DeleteOrderResult = { id, deleted: true };
      response.status(200).json(result);
    });
  }

  health(_request: Request, response: Response): void {
    const body: HealthStatus = { status: 'ok', service: SERVICE_NAME };
    response.status(200).json(body);
  }

  private async execute(
    next: NextFunction | undefined,
    action: () => Promise<void>,
  ): Promise<void> {
    try {
      await action();
    } catch (error) {
      if (typeof next === 'function') {
        next(error);
        return;
      }
      throw error;
    }
  }

  private readOrderId(rawValue: unknown): string {
    const id = this.firstQueryValue(rawValue) ?? '';
    if (id.length === 0) {
      throw new ValidationError(['id must be a non-empty string']);
    }
    if (id.length > ORDER_ID_MAX_LENGTH) {
      throw new ValidationError([`id must not exceed ${ORDER_ID_MAX_LENGTH} characters`]);
    }
    return id;
  }

  private readPageQuery(request: Request): PageQuery {
    const rawLimit = this.firstQueryValue(request.query?.limit);
    const rawCursor = this.firstQueryValue(request.query?.cursor);
    const issues: string[] = [];

    let limit: number | undefined;
    if (rawLimit !== undefined) {
      const normalized = rawLimit.trim();
      if (!/^\d+$/.test(normalized)) {
        issues.push('limit must be an integer between 1 and 100');
      } else {
        const parsed = Number(normalized);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
          issues.push('limit must be an integer between 1 and 100');
        } else {
          limit = parsed;
        }
      }
    }

    const query: PageQuery = {};
    if (limit !== undefined) {
      query.limit = limit;
    }
    if (rawCursor !== undefined) {
      query.cursor = rawCursor.trim();
    }

    issues.push(...validatePageQuery(query));
    if (issues.length > 0) {
      throw new InvalidPageQuery({ issues });
    }
    return query;
  }

  private firstQueryValue(value: unknown): string | undefined {
    if (Array.isArray(value)) {
      return value.length > 0 ? this.firstQueryValue(value[0]) : undefined;
    }
    if (typeof value !== 'string') {
      return undefined;
    }
    return value;
  }
}