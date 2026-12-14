// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useMemo, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';
import type { Order } from '../model/Order';
import type { UpdateOrderInput } from '../model/UpdateOrderInput';

function resolveErrorMessage(cause: unknown, fallback: string): string {
  throw new Error('TODO(reto): resolveErrorMessage');
}

export function useOrderEditor(gateway: OrderApi): {
  load(id: string): Promise<void>;
  update(id: string, input: UpdateOrderInput): Promise<Order>;
  order: Order | null;
  isSaving: boolean;
  error: string | null;
} {
  const [order, setOrder] = useState<Order | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (id: string): Promise<void> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  const update = useCallback(
    async (id: string, input: UpdateOrderInput): Promise<Order> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  return useMemo(
    () => ({ load, update, order, isSaving, error }),
    [load, update, order, isSaving, error],
  );
}