import { z } from 'zod';

export const registrationSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Name must contain only alphabetic characters and spaces'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  phone_number: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number'),
  college: z
    .string()
    .min(2, 'College name must be at least 2 characters'),
  college_type: z.enum(
    ['Engineering', 'Arts & Science', 'Medical', 'Commerce', 'Law', 'Other'],
    {
      errorMap: () => ({ message: 'Please select a college type' }),
    }
  ),
  parish_name: z
    .string()
    .min(2, 'Parish name must be at least 2 characters'),
  home: z
    .string()
    .min(2, 'Home location must be at least 2 characters'),
  fee_status: z.enum(['Paid', 'Unpaid'], {
    errorMap: () => ({ message: 'Please select fee status' }),
  }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;
