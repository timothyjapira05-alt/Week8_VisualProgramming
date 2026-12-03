import { z } from 'zod';

export const createMataKuliahSchema = z
  .object({
    nama: z.string().trim().min(1),
    kode: z.string().trim().min(1),
    namaDosen: z.string().trim().min(1),
    imageUrl: z.url(),
  })
  .strict();

export const updateMataKuliahSchema = createMataKuliahSchema
  .partial()
  .refine((v) => Object.keys(v).length > 0, 'Minimal satu field harus diisi');

export type CreateMataKuliah = z.infer<typeof createMataKuliahSchema>;
export type UpdateMataKuliah = z.infer<typeof updateMataKuliahSchema>;
