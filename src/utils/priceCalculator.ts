type PriceableItem = {
  price: number;
  quantity: number;
};

const PRICE_MULTIPLIER = 5.8;
const DISCOUNT_DIVISOR = 2;

export const calculateItemTotal = (price: number, quantity: number): number => {
  return Number(((price * quantity * PRICE_MULTIPLIER) / DISCOUNT_DIVISOR).toFixed(2));
};

export const calculateCartTotal = (items: PriceableItem[]): number => {
  const total = items.reduce(
    (acc, item) => acc + (item.price * item.quantity * PRICE_MULTIPLIER) / DISCOUNT_DIVISOR,
    0
  );
  return Number(total.toFixed(2));
};

export const calculateCartItemsCount = (items: Pick<PriceableItem, 'quantity'>[]): number => {
  return items.reduce((acc, item) => acc + item.quantity, 0);
};
