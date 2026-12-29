import './Checkout.scss';
import { useEffect } from 'react';
import { useCheckout } from '@/hooks/useCheckout';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from '@phosphor-icons/react';
import { useAddress } from '@/context/useAddress';
import { checkoutSteps } from '@/data/checkout';
import { useCart } from '@/context/useCart';

const Checkout = () => {
  const checkout = useCheckout();
  const cart = useCart((state) => state.cart);
  const address = useAddress((state) => state.address);
  const isLoadingAddress = useAddress((state) => state.isLoadingAddress);
  const isSavingAddress = useAddress((state) => state.isLoading);
  const navigate = useNavigate();
  const toggleCartOpen = useCart((state) => state.toggleCartOpen);
  const isCartOpen = useCart((state) => state.isCartOpen);

  useEffect(() => {
    document.title = 'Finalize a sua compra';

    return () => {
      if (isCartOpen) {
        toggleCartOpen();
      }
    };
  }, [toggleCartOpen, isCartOpen]);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/', { replace: true });
    }
  }, [cart, navigate]);

  const step = checkoutSteps.find((item) => item.id === checkout.currentStep);

  return (
    <main className="checkout-page">
      <h1>Finalize a sua compra</h1>
      <section className="checkout-step-container">
        <div className="checkout-return-container">
          <Button
            variant="default"
            type="button"
            onClick={() => navigate('/', { replace: true })}
            className="checkout-return-button"
            disabled={checkout.isLoading}
          >
            <XIcon color="white" />
            Cancelar
          </Button>
        </div>

        <div className="tw:flex tw:w-[90%] tw:max-w-xl tw:mt-5 tw:flex-row tw:items-start">
          {checkoutSteps.map((item, index) => {
            const isReached = item.id <= checkout.currentStep;
            const isLineActive = item.id < checkout.currentStep;

            return (
              <div
                key={item.id}
                className={`tw:flex tw:min-w-0 tw:flex-row tw:items-center ${
                  index < checkoutSteps.length - 1 ? 'tw:flex-1' : 'tw:flex-none'
                }`}
              >
                <div className="tw:flex tw:min-w-13 tw:md:min-w-16 tw:flex-col tw:items-center">
                  <div
                    className={`tw:w-4 tw:h-4 tw:md:w-5 tw:md:h-5 tw:text-[10px] tw:md:text-xs tw:rounded-full tw:flex tw:items-center tw:justify-center tw:font-bold tw:transition-colors tw:duration-300 ${
                      isReached
                        ? 'tw:bg-emerald-500 tw:text-white'
                        : 'tw:bg-zinc-700 tw:text-zinc-400'
                    }`}
                  >
                    {item.id}
                  </div>
                  <span
                    className={`tw:text-xs tw:mt-2 tw:transition-colors ${isReached ? 'tw:text-emerald-400 tw:font-medium' : 'tw:text-zinc-500'}`}
                  >
                    {item.label}
                  </span>
                </div>
                {index < checkoutSteps.length - 1 && (
                  <div
                    className={` tw:h-1 tw:min-w-6 tw:flex-1 tw:mx-2 tw:rounded tw:transition-colors tw:duration-300 ${isLineActive ? 'tw:bg-emerald-400' : 'tw:bg-zinc-400'}`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <section className="checkout-content-container">
          {step?.render({
            handleCheckout: checkout.handleCheckout,
            isLoading: checkout.isLoading,
          })}
        </section>

        <div className="checkout-navigation-container">
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() => checkout.handlePreviousStep()}
            disabled={checkout.currentStep === 1 || checkout.isLoading}
          >
            <ArrowLeftIcon />
            Voltar
          </Button>
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() => checkout.handleNextStep()}
            disabled={
              (checkout.currentStep === 2 &&
                (!address || isLoadingAddress || isSavingAddress)) ||
              checkout.currentStep === checkoutSteps.length ||
              checkout.isLoading
            }
          >
            Avançar
            <ArrowRightIcon />
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Checkout;
