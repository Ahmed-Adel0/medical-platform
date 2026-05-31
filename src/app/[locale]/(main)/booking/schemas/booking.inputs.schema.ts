import { z } from 'zod';

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const bookingSchema = z.object({
  name: z.string().min(3, 'name_error'),
  phone: z.string().min(1, 'phone_error'),
  doctor_id: z.string().optional(),
  appointmentDate: z.string().optional(),
  service: z.string().min(1, 'service_error'),
  date: z.string().optional(),
  time_slot: z.string().optional(),
  schedule_id: z.string().optional(), // ← أضف ده
  note: z.string().optional(),
});

export type BookingType = z.infer<typeof bookingSchema>;