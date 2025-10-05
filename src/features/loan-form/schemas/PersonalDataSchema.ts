import { z } from 'zod';

export const PersonalDataSchema = z.object({
  phoneNumber: z
    .string()
    .nonempty()
    .regex(/0\d{9}/, { error: 'Формат 0XXX XXX XXX' }),
  firstName: z.string().nonempty(),
  lastName: z.string().nonempty(),
  gender: z.literal(['m', 'f']),
});

export type PersonalData = z.infer<typeof PersonalDataSchema>;
