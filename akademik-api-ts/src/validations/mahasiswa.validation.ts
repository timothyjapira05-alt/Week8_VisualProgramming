import { z } from 'zod';

export const createMahasiswaSchema = z
  .object({
    nama: z.string().trim().min(1),
    nim: z.string().trim().min(1),
  })
  .strict();

export const updateMahasiswaSchema = createMahasiswaSchema
  .partial()
  .refine((v) => Object.keys(v).length > 0, 'Minimal satu field harus diisi');

export type CreateMahasiswa = z.infer<typeof createMahasiswaSchema>;
export type UpdateMahasiswa = z.infer<typeof updateMahasiswaSchema>;
