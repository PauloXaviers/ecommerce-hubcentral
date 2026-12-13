import { z } from 'zod';

export const addressSchema = z.object({
  street: z.string().min(1, 'A rua é obrigatória'),
  number: z.string().min(1, 'O número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(1, 'O bairro é obrigatório'),
  city: z.string().min(1, 'A cidade é obrigatória'),
  state: z.string().length(2, 'Use a sigla do estado com 2 letras'),
  zipCode: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido (ex: 00000-000)'),
});

export type AddressType = z.infer<typeof addressSchema>;
