import { Button } from '@/components/Button/Button';
import { Card } from '@/components/ui/card';
import { useCart, type CartProduct } from '@/context/useCart';
import { currencyFormatter } from '@/utils/currencyFormatter';
import { calculateCartItemsCount, calculateCartTotal } from '@/utils/priceCalculator';
import { useAddress } from '@/context/useAddress';
import { Separator } from '@base-ui/react';

export type PaymentProps = {
  handleCheckout: (cart: CartProduct[]) => Promise<void>;
  isLoading: boolean;
};

const Payment = ({ handleCheckout, isLoading }: PaymentProps) => {
  const cart = useCart((state) => state.cart);
  const address = useAddress((state) => state.address);

  const formattedTotal = currencyFormatter(calculateCartTotal(cart));
  const totalItems = calculateCartItemsCount(cart);

  return (
    <section className="tw:w-full tw:max-w-3xl tw:mx-auto tw:flex tw:flex-col tw:gap-4">
      <h2 className="tw:text-lg tw:md:text-xl tw:font-semibold tw:text-zinc-800">
        Revisão e pagamento
      </h2>

      <Card className="tw:w-full tw:max-w-none tw:m-0 tw:p-5 tw:md:p-6 tw:flex tw:flex-col tw:md:flex-row tw:gap-6 tw:md:gap-8 tw:items-stretch tw:shadow-sm">
        <div className="tw:flex-1 tw:flex tw:flex-col tw:justify-between tw:gap-4">
          <div className="tw:flex tw:flex-col tw:gap-1.5">
            <span className="tw:text-xs tw:font-semibold tw:uppercase tw:tracking-wider tw:text-zinc-700">
              Endereço de entrega
            </span>
            {address ? (
              <>
                <p className="tw:text-sm tw:md:text-base tw:font-medium tw:text-zinc-900 tw:leading-relaxed">
                  {address.street}, {address.number}
                  {address.complement ? ` - ${address.complement}` : ''}
                </p>
                <p className="tw:text-sm tw:text-zinc-600">
                  {address.neighborhood} - {address.city}/{address.state} - {address.zipCode}
                </p>
              </>
            ) : (
              <p className="tw:text-sm tw:text-zinc-600">Nenhum endereço informado.</p>
            )}
          </div>

          <p className="tw:text-xs tw:md:text-sm tw:font-medium tw:text-emerald-700 tw:bg-emerald-50 tw:px-3 tw:py-1.5 tw:rounded-md tw:w-fit">
            Chega em até 5 dias úteis
          </p>
        </div>

        <Separator
          orientation="horizontal"
          className="tw:block tw:md:hidden tw:bg-zinc-200 tw:h-px tw:w-full"
        />
        <Separator
          orientation="vertical"
          className="tw:hidden tw:md:block tw:bg-zinc-200 tw:w-px tw:self-stretch"
        />

        <div className="tw:flex-1 tw:md:max-w-xs tw:flex tw:flex-col tw:justify-between tw:gap-4">
          <div className="tw:flex tw:flex-col tw:gap-2.5">
            <span className="tw:text-xs tw:font-semibold tw:uppercase tw:tracking-wider tw:text-zinc-700">
              Resumo do pedido
            </span>

            <div className="tw:flex tw:items-center tw:justify-between tw:text-sm tw:text-zinc-600">
              <span>Quantidade de itens</span>
              <span className="tw:font-medium tw:text-zinc-900 tw:tracking-wider">
                {totalItems}
              </span>
            </div>

            <div className="tw:flex tw:items-baseline tw:justify-between tw:pt-2 tw:border-t tw:border-zinc-200">
              <span className="tw:text-base tw:font-semibold tw:text-zinc-900">Total</span>
              <span className="tw:text-xl tw:font-bold tw:text-zinc-900">{formattedTotal}</span>
            </div>

            <p className="tw:text-xs tw:text-zinc-500 tw:text-right">
              Em até 12x sem juros
            </p>
          </div>

          <Button
            type="button"
            buttonColor="green"
            borderRadius="default"
            onClick={() => handleCheckout(cart)}
            className="tw:min-w-30 tw:md:w-full tw:h-11 tw:text-base tw:font-semibold"
            disabled={isLoading}
          >
            {isLoading ? 'Finalizando...' : 'Comprar'}
          </Button>
        </div>
      </Card>
    </section>
  );
};

export default Payment;
