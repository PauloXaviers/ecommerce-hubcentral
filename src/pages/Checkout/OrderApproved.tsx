import { Button } from '@/components/Button/Button';
import { Card } from '@/components/ui/card';
import { useCart } from '@/context/useCart';
import { CheckCircleIcon, PackageIcon } from '@phosphor-icons/react';
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const OrderApproved = () => {
  const clearCart = useCart((state) => state.clearCart);
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (!orderId) {
      navigate('/', { replace: true });
      return;
    }
    document.title = 'Pedido aprovado';
    clearCart();
  }, [clearCart, orderId, navigate]);

  return (
    <section className="tw:w-full tw:min-h-screen tw:flex tw:items-center tw:justify-center tw:px-4 tw:py-8">
      <Card className="tw:w-full tw:max-w-lg tw:m-0 tw:p-6 tw:md:p-8 tw:flex tw:flex-col tw:items-center tw:text-center tw:gap-6 tw:shadow-sm">
        <div className="tw:w-16 tw:h-16 tw:md:w-20 tw:md:h-20 tw:rounded-full tw:bg-emerald-50 tw:flex tw:items-center tw:justify-center tw:text-emerald-600">
          <CheckCircleIcon size={44} weight="fill" />
        </div>

        <div className="tw:flex tw:flex-col tw:gap-2">
          <h1 className="tw:text-xl tw:md:text-2xl tw:font-bold tw:text-zinc-900">
            Pedido realizado com sucesso!
          </h1>
          <p className="tw:text-sm tw:md:text-base tw:text-zinc-600 tw:leading-relaxed">
            Obrigado pela sua compra. Recebemos o seu pedido e ele já está sendo processado.
          </p>
        </div>

        <div className="tw:w-full tw:rounded-lg tw:border tw:border-zinc-200 tw:bg-zinc-50 tw:p-4 tw:flex tw:flex-col tw:gap-1">
          <span className="tw:text-xs tw:font-semibold tw:uppercase tw:tracking-wider tw:text-zinc-500">
            Número do pedido
          </span>
          <span className="tw:text-base tw:md:text-lg tw:font-bold tw:text-zinc-900 tw:break-all">
            {orderId}
          </span>
        </div>

        <div className="tw:w-full tw:flex tw:items-center tw:justify-center tw:gap-2.5 tw:text-xs tw:md:text-sm tw:text-emerald-700 tw:bg-emerald-50 tw:px-4 tw:py-2.5 tw:rounded-md">
          <PackageIcon size={18} weight="bold" className="tw:shrink-0" />
          <span>Em breve você poderá acompanhar o status da entrega.</span>
        </div>

        <div className="tw:w-full tw:flex tw:flex-row tw:gap-3 tw:pt-2">
          <Button
            type="button"
            buttonColor="gray-medium"
            borderRadius="default"
            className="tw:w-full tw:h-11 tw:text-sm tw:md:text-base tw:font-medium"
            onClick={() => navigate('/orders')}
          >
            Meus pedidos
          </Button>
          <Button
            type="button"
            buttonColor="green"
            borderRadius="default"
            className="tw:w-full tw:h-11 tw:text-sm tw:md:text-base tw:font-semibold"
            onClick={() => navigate('/')}
          >
            Continuar comprando
          </Button>
        </div>
      </Card>
    </section>
  );
};

export default OrderApproved;
