import { describe, expect, it } from 'vitest';

import { OrderPageService } from '../orders/core/OrderPageService';
import { InvalidPageQuery } from '../orders/domain/errors/InvalidPageQuery';
import { Order } from '../orders/domain/models/Order';
import { OrderPage } from '../orders/domain/models/OrderPage';
import { PageQuery, encodePageCursor } from '../orders/domain/models/PageQuery';
import { OrderPageRepository } from '../orders/ports/OrderPageRepository';

const SAMPLE_ORDER: Order = {
  id: 'order-1',
  customerId: 'customer-1',
  items: [
    {
      productId: 'product-1',
      productName: 'Mechanical keyboard',
      quantity: 2,
      unitPrice: 50,
    },
  ],
  total: 100,
  status: 'PENDING',
  version: 1,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
};

const SAMPLE_PAGE: OrderPage = {
  orders: [SAMPLE_ORDER],
  nextCursor: 'next-page-token',
};

interface OrderPageServiceHarness {
  readonly service: OrderPageService;
  readonly queries: PageQuery[];
}

function createHarness(page: OrderPage = SAMPLE_PAGE): OrderPageServiceHarness {
  const queries: PageQuery[] = [];
  const repository = {
    async list(query: PageQuery): Promise<OrderPage> {
      queries.push(query);
      return page;
    },
  };

  return {
    service: new OrderPageService(repository as unknown as OrderPageRepository),
    queries,
  };
}

describe('OrderPageService', () => {
  it('aplica-pagina-predeterminada: consulta sin tamano ni cursor usa limit 20, cursor undefined y devuelve la pagina del puerto', async () => {
    const { service, queries } = createHarness();

    const result = await service.list({});

    expect(queries).toHaveLength(1);
    expect(queries[0].limit).toBe(20);
    expect(queries[0].cursor).toBeUndefined();
    expect(result).toBe(SAMPLE_PAGE);
    expect(result.orders).toEqual([SAMPLE_ORDER]);
  });

  it('reenvia-pagina-acotada: conserva un limit 50 y un cursor opaco valido sin alterar la pagina', async () => {
    const cursor = encodePageCursor({
      createdAt: SAMPLE_ORDER.createdAt,
      id: SAMPLE_ORDER.id,
    });
    const { service, queries } = createHarness();

    const result = await service.list({ limit: 50, cursor });

    expect(queries).toHaveLength(1);
    expect(queries[0].limit).toBe(50);
    expect(queries[0].cursor).toBe(cursor);
    expect(result).toBe(SAMPLE_PAGE);
  });

  it('error-tamano-pagina-invalido: rechaza limites fuera de 1..100 sin invocar el repositorio', async () => {
    for (const limit of [0, 101]) {
      const { service, queries } = createHarness();

      await expect(service.list({ limit })).rejects.toBeInstanceOf(InvalidPageQuery);
      expect(queries).toHaveLength(0);
    }
  });

  it('error-cursor-invalido: rechaza cursores vacios, con espacios o mayores a 1024 caracteres sin invocar el repositorio', async () => {
    const invalidCursors = ['', '   ', 'cursor con espacios', 'a'.repeat(1025)];

    for (const cursor of invalidCursors) {
      const { service, queries } = createHarness();

      await expect(service.list({ cursor })).rejects.toBeInstanceOf(InvalidPageQuery);
      expect(queries).toHaveLength(0);
    }
  });
});