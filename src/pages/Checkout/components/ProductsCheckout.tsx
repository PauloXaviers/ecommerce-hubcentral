import Card from '@/components/Card/Card';
import { Card as CardUI } from '@/components/ui/card';
import { useCart } from '@/context/useCart';
import { PlusIcon, MinusIcon, TrashIcon } from '@phosphor-icons/react';
import { currencyFormatter } from '@/utils/currencyFormatter';
import {
  calculateCartItemsCount,
  calculateCartTotal,
  calculateItemTotal,
} from '@/utils/priceCalculator';

const ProductsCheckout = () => {
  const cart = useCart((state) => state.cart);
  const removeQuantity = useCart((state) => state.removeQuantity);
  const addCart = useCart((state) => state.addCart);
  const removeFromCart = useCart((state) => state.removeFromCart);

  return (
    <section className="tw:flex tw:flex-col tw:md:flex-row tw:items-start tw:justify-around tw:gap-10 tw:w-[90%]">
      <section className="tw:flex tw:flex-col tw:gap-5">
        {cart.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.images[0]}
            direction="row"
          >
            <p>{currencyFormatter(calculateItemTotal(item.price, item.quantity))}</p>
            <div className="tw:flex tw:gap-2">
              <button
                type="button"
                onClick={() => removeQuantity(item)}
                aria-label={`Diminuir quantidade de ${item.title}`}
              >
                <MinusIcon size={17} weight="bold" />
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                onClick={() => addCart(item)}
                aria-label={`Adicionar quantidade de ${item.title}`}
              >
                <PlusIcon size={17} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => removeFromCart(item)}
                aria-label={`Remover ${item.title} do carrinho`}
              >
                <TrashIcon size={17} weight="bold" color="red" />
              </button>
            </div>
          </Card>
        ))}
      </section>
      <div className="tw:flex tw:md:sticky tw:md:top-4 tw:md:w-50 tw:self-start tw:flex-col">
        <CardUI className="tw:p-4">
          <p>
            <b>Quantidade de itens:</b> {calculateCartItemsCount(cart)}
          </p>
          <p>
            <b>Total:</b> {currencyFormatter(calculateCartTotal(cart))}
          </p>
        </CardUI>
      </div>
    </section>
  );
};

export default ProductsCheckout;
