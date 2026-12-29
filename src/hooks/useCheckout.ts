import { type CartProduct } from '@/context/useCart';
import { checkoutSteps } from '@/data/checkout';
import { useState } from 'react';
import { checkout } from '@/api/services/checkout';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { AppError } from '@/types/error';
import { FirebaseError } from 'firebase/app';

export const useCheckout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePreviousStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };
  const handleNextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, checkoutSteps.length));
  };

  const handleCheckout = async (cart: CartProduct[]) => {
    setIsLoading(true);
    try {
      const response = await checkout(cart);

      if (response.status === 200) {
        toast.success(response.message);
        const queryParams = new URLSearchParams({ orderId: response.orderId });
        navigate(`/order-approved?${queryParams.toString()}`, { replace: true });
      }
    } catch (err) {
      if (err instanceof AppError) {
        if (err.status === 404) {
          setCurrentStep(2);
          toast.error(err.message);
          return;
        }
        toast.error(err.message);
        return;
      }
      if (err instanceof FirebaseError) {
        toast.error('Erro ao realizar compra, por favor tente novamente mais tarde');
        console.error(err.code);
        return;
      }
      toast.error('Erro em nossos servidores, tente novamente mais tarde');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    currentStep,
    isLoading,
    handleNextStep,
    handlePreviousStep,
    handleCheckout,
  };
};
