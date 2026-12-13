import z from 'zod';
import { addressSchema } from './address';

export const cartSchema = z.array(
  z.object({
    id: z.number(),
    title: z.string(),
    description: z.string(),
    price: z.number(),
    category: z.string(),
    rating: z.number(),
    stock: z.string(),
    images: z.array(z.string()),
    tags: z.array(z.string()),
    quantity: z.number(),
  })
);

export const orderSchema = z.object({
  id: z.string('O id da compra precisa ser uma string'),
  createdAt: z.number(),
  cart: cartSchema,
  address: addressSchema,
  totalPrice: z.number(),
  totalItems: z.number(),
});

export type OrderType = z.infer<typeof orderSchema>;
