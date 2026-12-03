import { z } from 'zod';

export const daftarKelasSchema = z
  .object({
    matakuliahId: z.number().int().positive(),
    tanggalKelas: z.iso.date(), // YYYY-MM-DD
    jamKelas: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'jamKelas harus berformat HH:mm'),
  })
  .strict();

export type DaftarKelas = z.infer<typeof daftarKelasSchema>;
