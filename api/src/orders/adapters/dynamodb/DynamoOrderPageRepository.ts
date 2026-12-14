import { QueryCommand, QueryCommandInput } from '@aws-sdk/lib-dynamodb';
import { Order } from '../../domain/models/Order';
import {
  OrderItem,
  normalizeOrderItem,
  roundMoney,
  validateOrderItem,
} from '../../domain/models/OrderItem';
import { OrderPage } from '../../domain/models/OrderPage';
import {
  PageQuery,
  decodePageCursor,
  encodePageCursor,
  normalizePageQuery,
} from '../../domain/models/PageQuery';
import { InvalidPageQuery } from '../../domain/errors/InvalidPageQuery';
import { PersistenceUnavailable } from '../../domain/errors/PersistenceUnavailable';
import { OrderPageRepository } from '../../ports/OrderPageRepository';
import { DynamoDBDocumentClient } from './DynamoDbDocumentClient';

const ORDERS_INDEX_NAME = 'GSI1';
const ORDERS_PARTITION_KEY = 'ORDERS';
const ORDER_KEY_PREFIX = 'ORDER#';

// Se proyectan solo los atributos del agregado. Los nombres viajan con alias
// porque "status" e "items" son palabras reservadas de DynamoDB.
const PROJECTION_EXPRESSION =
  '#id, #customerId, #items, #total, #status, #version, #createdAt, #updatedAt';

const PROJECTION_ATTRIBUTE_NAMES: Readonly<Record<string, string>> = {
  '#id': 'id',
  '#customerId': 'customerId',
  '#items': 'items',
  '#total': 'total',
  '#status': 'status',
  '#version': 'version',
  '#createdAt': 'createdAt',
  '#updatedAt': 'updatedAt',
};

/**
 * Puerto minimo que necesita este adaptador del cliente documental.
 * Se tipa localmente para no acoplar el listado a la forma concreta del
 * wrapper compartido ni a los comandos de otros casos de uso.
 */
interface DocumentClientPort {
  send(command: QueryCommand): Promise<unknown>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Adaptador de lectura paginada sobre GSI1.
 *
 * Nunca ejecuta Scan: la unica operacion es Query sobre la particion ORDERS,
 * ordenada por GSI1SK (createdAt#id). El LastEvaluatedKey de DynamoDB se
 * traduce a un cursor base64url opaco para que el cliente no conozca claves.
 */
export class DynamoOrderPageRepository implements OrderPageRepository {
  private readonly client: DocumentClientPort;
  private readonly tableName: string;

  constructor(client: DynamoDBDocumentClient, tableName: string) {
    this.client = client as unknown as DocumentClientPort;
    this.tableName = typeof tableName === 'string' ? tableName.trim() : '';
  }

  async list(query: PageQuery = {}): Promise<OrderPage> {
    const normalized = normalizePageQuery(query);
    const tableName = this.requireTableName();
    const input = this.buildQueryInput(tableName, normalized.limit, normalized.cursor);

    let output: unknown;
    try {
      output = await this.client.send(new QueryCommand(input));
    } catch {
      throw new PersistenceUnavailable(
        'The orders listing could not be completed. Please retry later.',
      );
    }

    return this.toOrderPage(output);
  }

  private requireTableName(): string {
    // La configuracion se valida en el primer uso, no al arrancar el proceso.
    if (this.tableName.length === 0) {
      throw new PersistenceUnavailable('The orders table name is not configured.');
    }
    return this.tableName;
  }

  private buildQueryInput(
    tableName: string,
    limit: number,
    cursor: string | undefined,
  ): QueryCommandInput {
    const input: QueryCommandInput = {
      TableName: tableName,
      IndexName: ORDERS_INDEX_NAME,
      KeyConditionExpression: '#gsi1pk = :ordersPartition',
      ProjectionExpression: PROJECTION_EXPRESSION,
      ExpressionAttributeNames: {
        '#gsi1pk': 'GSI1PK',
        ...PROJECTION_ATTRIBUTE_NAMES,
      },
      ExpressionAttributeValues: {
        ':ordersPartition': ORDERS_PARTITION_KEY,
      },
      Limit: limit,
      ScanIndexForward: false,
    };

    if (cursor !== undefined) {
      input.ExclusiveStartKey = this.toExclusiveStartKey(cursor);
    }

    return input;
  }

  private toExclusiveStartKey(cursor: string): Record<string, string> {
    const position = decodePageCursor(cursor);
    if (position === undefined) {
      throw new InvalidPageQuery('The provided cursor is invalid or has expired.');
    }

    // En un indice global la clave de continuacion incluye tanto las claves
    // del indice como las de la tabla base.
    return {
      PK: `${ORDER_KEY_PREFIX}${position.id}`,
      SK: `${ORDER_KEY_PREFIX}${position.id}`,
      GSI1PK: ORDERS_PARTITION_KEY,
      GSI1SK: `${position.createdAt}#${position.id}`,
    };
  }

  private toOrderPage(output: unknown): OrderPage {
    const record = isRecord(output) ? output : undefined;
    const rawItems = record !== undefined && Array.isArray(record.Items) ? record.Items : [];

    const orders: Order[] = [];
    for (const rawItem of rawItems) {
      const order = this.toOrder(rawItem);
      if (order !== undefined) {
        orders.push(order);
      }
    }

    const page: OrderPage = { orders };
    const nextCursor = this.toNextCursor(record?.LastEvaluatedKey);
    if (nextCursor !== undefined) {
      page.nextCursor = nextCursor;
    }
    return page;
  }

  private toNextCursor(rawKey: unknown): string | undefined {
    if (rawKey === undefined) {
      return undefined;
    }
    if (!isRecord(rawKey)) {
      throw new PersistenceUnavailable('The persistence layer returned an invalid page key.');
    }

    const partition = rawKey.GSI1PK;
    if (partition !== undefined && partition !== ORDERS_PARTITION_KEY) {
      throw new PersistenceUnavailable('The persistence layer returned an unexpected page key.');
    }

    const sortKey = rawKey.GSI1SK;
    if (typeof sortKey !== 'string') {
      throw new PersistenceUnavailable('The persistence layer returned an incomplete page key.');
    }

    // GSI1SK = <createdAt>#<id>. El ISO-8601 no contiene '#', por lo que el
    // primer separador delimita ambos componentes con seguridad.
    const separatorIndex = sortKey.indexOf('#');
    if (separatorIndex <= 0 || separatorIndex === sortKey.length - 1) {
      throw new PersistenceUnavailable('The persistence layer returned a malformed page key.');
    }

    const createdAt = sortKey.slice(0, separatorIndex);
    const id = sortKey.slice(separatorIndex + 1);
    if (id.trim().length === 0 || Number.isNaN(Date.parse(createdAt))) {
      throw new PersistenceUnavailable('The persistence layer returned a malformed page key.');
    }

    return encodePageCursor({ createdAt, id });
  }

  private toOrder(value: unknown): Order | undefined {
    if (!isRecord(value)) {
      return undefined;
    }

    const { id, customerId, items, total, status, version, createdAt, updatedAt } = value;

    if (typeof id !== 'string' || id.trim().length === 0) {
      return undefined;
    }
    if (typeof customerId !== 'string' || customerId.trim().length === 0) {
      return undefined;
    }
    if (!Array.isArray(items) || items.length === 0) {
      return undefined;
    }

    const mappedItems: OrderItem[] = [];
    for (const rawItem of items) {
      if (validateOrderItem(rawItem).length > 0) {
        return undefined;
      }
      mappedItems.push(normalizeOrderItem(rawItem as OrderItem));
    }

    if (typeof total !== 'number' || !Number.isFinite(total) || total < 0) {
      return undefined;
    }
    if (typeof status !== 'string' || status.trim().length === 0) {
      return undefined;
    }
    if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
      return undefined;
    }
    if (typeof createdAt !== 'string' || Number.isNaN(Date.parse(createdAt))) {
      return undefined;
    }
    if (typeof updatedAt !== 'string' || Number.isNaN(Date.parse(updatedAt))) {
      return undefined;
    }

    // Se construye el modelo explicitamente para no exponer atributos de
    // infraestructura que pudieran colarse en la proyeccion.
    return {
      id,
      customerId,
      items: mappedItems,
      total: roundMoney(total),
      status,
      version,
      createdAt,
      updatedAt,
    };
  }
}

export default DynamoOrderPageRepository;