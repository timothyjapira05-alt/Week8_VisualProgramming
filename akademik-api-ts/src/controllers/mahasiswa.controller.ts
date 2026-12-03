import { asyncHandler } from '../middleware/async-handler';
import { mahasiswaService } from '../services/mahasiswa.service';
import { idSchema } from '../validations/common';
import { createMahasiswaSchema, updateMahasiswaSchema } from '../validations/mahasiswa.validation';
import { daftarKelasSchema } from '../validations/kelas.validation';

export const create = asyncHandler(async (req, res) => {
  const data = await mahasiswaService.create(createMahasiswaSchema.parse(req.body));
  res.status(201).json(data);
});

export const list = asyncHandler(async (_req, res) => {
  res.json(await mahasiswaService.list());
});

export const update = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const data = await mahasiswaService.update(id, updateMahasiswaSchema.parse(req.body));
  res.json(data);
});

export const remove = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  await mahasiswaService.remove(id);
  res.json({ message: 'Mahasiswa berhasil dihapus' });
});

export const addToKelas = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const data = await mahasiswaService.addToKelas(id, daftarKelasSchema.parse(req.body));
  res.status(201).json(data);
});
