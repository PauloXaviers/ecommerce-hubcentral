import { addressSchema, type AddressType } from '@/types/address';
import { ref, update, get } from 'firebase/database';
import { auth, database } from '@/config/firebase';
import { AppError } from '@/types/error';

type PromiseResponse = {
  data: AddressType;
  status: number;
};

export async function getAddress(): Promise<PromiseResponse> {
  const user = auth.currentUser;
  if (!user) {
    throw new AppError('Faça login para acessar seu endereço.', 401);
  }
  const snapshot = await get(ref(database, `address/user-${user.uid}`));

  if (!snapshot.exists()) {
    throw new AppError('Nenhum endereço cadastrado.', 404);
  }
  const data = snapshot.val();
  const result = addressSchema.safeParse(data);

  if (!result.success) {
    throw new AppError('Os dados do endereço são inválidos.', 400);
  }

  return { data: result.data, status: 200 };
}

export async function saveAddress(address: AddressType): Promise<void> {
  const user = auth.currentUser;
  if (!user) {
    throw new AppError('Faça login para salvar seu endereço.', 401);
  }
  const result = addressSchema.safeParse(address);
  if (!result.success) {
    throw new AppError(
      'Os dados do endereço são inválidos.',
      400
    );
  }
  await update(ref(database, `address/user-${user.uid}`), result.data);
}
