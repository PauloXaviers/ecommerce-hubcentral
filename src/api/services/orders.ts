import { AppError } from '@/types/error';
import { ref, get } from 'firebase/database';
import { type OrderType, orderSchema } from '@/types/order';
import { database } from '@/config/firebase';
import z from 'zod';

type RawOrders = Record<string, Omit<OrderType, 'id'>>;

export const getOrders = async (userId: string): Promise<OrderType[]> => {
  const snapshot = await get(ref(database, `orders/user-${userId}`));

  if (!snapshot.exists()) {
    throw new AppError('Não há compras realizadas', 404);
  }

  const rawOrders: RawOrders = snapshot.val();

  const orders = Object.entries(rawOrders).map(([key, item]) => ({
    id: key,
    ...item,
  }));

  const result = z.array(orderSchema).safeParse(orders);

  if (!result.success) {
    throw new AppError('Os dados não estão corretos', 400);
  }

  const formattedOrders: OrderType[] = result.data.map((order) => ({
    ...order,
    cart: order.cart.map((product) => ({
      ...product,
      price: (product.price * 5.8) / 2,
    })),
  }));

  return formattedOrders;
};
