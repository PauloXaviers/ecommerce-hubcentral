import type { ReactNode } from 'react';
import AddressForm from '@/components/AddressForm/AddressForm';
import Payment, { type PaymentProps } from '@/pages/Checkout/components/Payment';
import ProductsCheckout from '@/pages/Checkout/components/ProductsCheckout';

type CheckoutStep = {
  id: number;
  label: string;
  render: (props: PaymentProps) => ReactNode;
};

export const checkoutSteps: CheckoutStep[] = [
  {
    id: 1,
    label: 'Produtos',
    render: () => <ProductsCheckout />,
  },
  {
    id: 2,
    label: 'Endereço',
    render: () => <AddressForm />,
  },
  {
    id: 3,
    label: 'Pagamento',
    render: ({ handleCheckout, isLoading }) => (
      <Payment isLoading={isLoading} handleCheckout={handleCheckout} />
    ),
  },
];
