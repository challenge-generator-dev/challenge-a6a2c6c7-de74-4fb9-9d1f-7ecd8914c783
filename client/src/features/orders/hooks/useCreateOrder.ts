// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';
import type { CreateOrderInput } from '../model/CreateOrderInput';
import type { Order } from '../model/Order';

function getCreateOrderErrorMessage(cause: unknown): string {
  throw new Error('TODO(reto): getCreateOrderErrorMessage');
}

export function useCreateOrder(gateway: OrderApi): {
  create(input: CreateOrderInput): Promise<Order>;
  isSubmitting: boolean;
  error: string | null;
} {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(
    async (input: CreateOrderInput): Promise<Order> => {
      throw new Error('TODO(reto): useCallback');
    },
    [gateway],
  );

  return { create, isSubmitting, error };
}