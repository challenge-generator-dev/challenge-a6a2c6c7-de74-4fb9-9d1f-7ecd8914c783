import { Order } from './Order';

/**
 * Página de órdenes devuelta por el caso de uso de consulta.
 *
 * El cursor es opaco para el cliente: solo debe reenviarse en la petición
 * siguiente. Su ausencia indica que no existen más resultados disponibles.
 */
export interface OrderPage {
  orders: Order[];
  nextCursor?: string;
}

/** Crea una página vacía sin inventar un cursor de continuación. */
export function emptyOrderPage(): OrderPage {
  return { orders: [] };
}

/**
 * Construye una página normalizando la colección y omitiendo cursores vacíos.
 * Se copian las líneas para evitar que quien reciba la página pueda mutar el
 * estado interno de un repositorio o de otra respuesta previamente generada.
 */
export function createOrderPage(
  orders: readonly Order[],
  nextCursor?: string,
): OrderPage {
  const page: OrderPage = {
    orders: orders.map((order) => ({
      ...order,
      items: order.items.map((item) => ({ ...item })),
    })),
  };

  if (typeof nextCursor === 'string' && nextCursor.trim().length > 0) {
    page.nextCursor = nextCursor.trim();
  }

  return page;
}

/** Indica si el cliente dispone de una posición válida para continuar. */
export function hasNextOrderPage(page: OrderPage): boolean {
  return typeof page.nextCursor === 'string' && page.nextCursor.length > 0;
}

/**
 * Validación estructural mínima del resultado antes de cruzar el borde HTTP.
 * No interpreta el cursor: su formato y autenticidad pertenecen a la capa de
 * aplicación y al adaptador que conoce la posición dentro del índice.
 */
export function isOrderPage(value: unknown): value is OrderPage {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as { orders?: unknown; nextCursor?: unknown };
  if (!Array.isArray(candidate.orders)) {
    return false;
  }

  return (
    candidate.nextCursor === undefined ||
    (typeof candidate.nextCursor === 'string' && candidate.nextCursor.trim().length > 0)
  );
}