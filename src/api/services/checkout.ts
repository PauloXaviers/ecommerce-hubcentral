import { type CartProduct } from '@/context/useCart';
import { ref, push, set } from 'firebase/database';
import { database, auth } from '@/config/firebase';
import { orderSchema, cartSchema, type OrderType } from '@/types/order';
import { AppError } from '@/types/error';
import { getAddress } from './address';
import { calculateCartItemsCount, calculateCartTotal } from '@/utils/priceCalculator';

export async function checkout(
  cart: CartProduct[]
): Promise<{ message: string; status: 200; orderId: string }> {
  const user = auth.currentUser;
  try {
    if (!user) {
      throw new AppError('Faça login para continuar com a compra.', 401);
    }

    if (cart.length === 0) {
      throw new AppError('Seu carrinho está vazio. Adicione itens antes de continuar.', 400);
    }

    const cartResult = cartSchema.safeParse(cart);

    if (!cartResult.success) {
      throw new AppError(
        'Há dados inválidos no carrinho. Revise os itens e tente novamente.',
        400
      );
    }

    const response = await getAddress();

    const orderPayload: Omit<OrderType, 'id'> = {
      createdAt: Date.now(),
      cart: cartResult.data,
      address: response.data,
      totalPrice: calculateCartTotal(cartResult.data),
      totalItems: calculateCartItemsCount(cartResult.data),
    };

    const orderResult = orderSchema.omit({ id: true }).safeParse(orderPayload);

    if (!orderResult.success) {
      throw new AppError(
        'Não foi possível concluir a compra. Verifique os dados e tente novamente.',
        400
      );
    }

    const reference = ref(database, `orders/user-${user.uid}`);
    const orderRef = push(reference);

    if (orderRef.key === null) {
      throw new AppError('Não foi possível iniciar a compra. Tente novamente.', 500);
    }

    await set(orderRef, orderResult.data);

    return { message: 'Compra realizada com sucesso', status: 200, orderId: orderRef.key };
  } catch (err) {
    if (err instanceof AppError && err.status === 404) {
      throw new AppError('Cadastre um endereço para continuar com a compra.', 404);
    }
    throw err;
  }
}
