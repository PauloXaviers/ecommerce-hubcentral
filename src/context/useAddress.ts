import type { AddressType } from '@/types/address';
import { getAddress, saveAddress } from '@/api/services/address';
import { create } from 'zustand';
import { AppError } from '@/types/error';
import { FirebaseError } from 'firebase/app';
import toast from 'react-hot-toast';

type AddressProps = {
  address: AddressType | null;
  isLoading: boolean;
  isLoadingAddress: boolean;
  getAddress: () => Promise<void>;
  saveNewAddress: (address: AddressType) => Promise<void>;
};

export const useAddress = create<AddressProps>((set) => ({
  address: null,
  isLoading: false,
  isLoadingAddress: false,
  getAddress: async () => {
    set(() => ({
      isLoadingAddress: true,
    }));
    try {
      const response = await getAddress();
      set(() => ({
        address: response.data,
      }));
    } catch (err) {
      if (err instanceof AppError && err.status === 404) {
        set(() => ({
          address: null,
        }));
      }
      throw err;
    } finally {
      set(() => ({
        isLoadingAddress: false,
      }));
    }
  },
  saveNewAddress: async (address: AddressType) => {
    set(() => ({
      isLoading: true,
    }));
    try {
      await saveAddress(address);
      set(() => ({
        address: address,
      }));
      toast.success('Endereço salvo com sucesso.');
    } catch (err) {
      if (err instanceof AppError) {
        toast.error(err.message);
        throw err;
      } else if (err instanceof FirebaseError) {
        toast.error('Não foi possível salvar o endereço. Tente novamente.');
        throw err;
      } else {
        toast.error('Ocorreu um erro inesperado. Tente novamente mais tarde.');
        throw err;
      }
    } finally {
      set(() => ({
        isLoading: false,
      }));
    }
  },
}));
