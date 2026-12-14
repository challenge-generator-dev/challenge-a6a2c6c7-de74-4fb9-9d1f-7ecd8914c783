// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useMemo, useState } from 'react';
import type { OrderApi } from '../api/OrderApi';

export interface UseDeleteOrderResult {
  remove(id: string): Promise<void>;
  deletedId: string | null;
  isDeleting: boolean;
  error: string | null;
}

type DeleteOrderOperation = (id: string) => Promise<unknown>;

interface DeleteOrderGateway {
  deleteOrder?: DeleteOrderOperation;
  delete?: DeleteOrderOperation;
}

const DELETE_FALLBACK_ERROR = 'No se pudo eliminar la orden. Inténtalo nuevamente.';
const NOT_CONFIRMED_ERROR = 'El servicio no confirmó la eliminación de la orden.';
const MISSING_OPERATION_ERROR = 'El puerto OrderApi no expone la operación de eliminación.';

function toDeleteErrorMessage(cause: unknown): string {
  throw new Error('TODO(reto): toDeleteErrorMessage');
}

function resolveDeleteOrder(gateway: OrderApi): DeleteOrderOperation {
  throw new Error('TODO(reto): resolveDeleteOrder');
}

function deletionWasRejected(result: unknown): boolean {
  throw new Error('TODO(reto): deletionWasRejected');
}

export function useDeleteOrder(gateway: OrderApi): UseDeleteOrderResult {
  throw new Error('TODO(reto): useDeleteOrder');
}

export default useDeleteOrder;