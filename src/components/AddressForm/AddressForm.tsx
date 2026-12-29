import { useAddress } from '@/context/useAddress';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type AddressType, addressSchema } from '@/types/address';
import { Card, CardHeader, CardContent, CardFooter, CardTitle } from '../ui/card';
import InputController from '../InputController/InputController';
import { Button } from '../ui/button';
import { PencilSimpleLineIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import SkeletonAddressForm from './SkeletonAddressForm';
import './AddressForm.scss';

const AddressForm = () => {
  const address = useAddress((state) => state.address);
  const isLoading = useAddress((state) => state.isLoading);
  const isLoadingAddress = useAddress((state) => state.isLoadingAddress);
  const saveNewAddress = useAddress((state) => state.saveNewAddress);
  const getAddress = useAddress((state) => state.getAddress);
  const [isEditing, setIsEditing] = useState(false);

  const isInputDisabled = Boolean(address) && !isEditing;

  useEffect(() => {
    getAddress();
  }, [getAddress]);

  const handleEnableEdit = () => {
    if (address) setIsEditing(true);
  };

  const handleSubmitAddress = async (data: AddressType) => {
    try {
      await saveNewAddress(data);
      setIsEditing(false);
    } catch (err) {
      console.log(err);
    }
  };

  const form = useForm<AddressType>({
    resolver: zodResolver(addressSchema),
    values: {
      street: address?.street ?? '',
      number: address?.number ?? '',
      complement: address?.complement ?? '',
      neighborhood: address?.neighborhood ?? '',
      city: address?.city ?? '',
      state: address?.state ?? '',
      zipCode: address?.zipCode ?? '',
    },
  });

  if (isLoadingAddress) {
    return <SkeletonAddressForm />;
  }

  return (
    <Card className="tw:mx-10! tw:w-[85vw] tw:md:w-[90vw] tw:md:max-w-150">
      <CardHeader>
        <CardTitle>Endereço</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(handleSubmitAddress)}
          id="address-form"
          className="address-form-grid"
        >
          <InputController
            control={form.control}
            name="zipCode"
            label="CEP"
            inputId="zipCode"
            autoComplete="postal-code"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="street"
            label="Rua"
            inputId="street"
            autoComplete="street-address"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="number"
            label="Número"
            inputId="number"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="complement"
            label="Complemento (opcional)"
            inputId="complement"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="neighborhood"
            label="Bairro"
            inputId="neighborhood"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="city"
            label="Cidade"
            inputId="city"
            autoComplete="address-level2"
            disabled={isInputDisabled}
          />
          <InputController
            control={form.control}
            name="state"
            label="Estado"
            inputId="state"
            autoComplete="address-level1"
            disabled={isInputDisabled}
          />
        </form>
      </CardContent>
      <CardFooter className="tw:flex-row">
        {address && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleEnableEdit}
            disabled={isEditing || isLoading}
          >
            <PencilSimpleLineIcon size={24} />
            Editar
          </Button>
        )}
        <Button
          disabled={(!!address && isInputDisabled) || isLoading}
          size="lg"
          className={'tw:rounded-none'}
          form="address-form"
          type="submit"
        >
          {isLoading ? 'Salvando...' : 'Salvar'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AddressForm;
