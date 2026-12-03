import { asyncHandler } from '../middleware/async-handler';
import { mataKuliahService } from '../services/matakuliah.service';
import { idSchema } from '../validations/common';
import { createMataKuliahSchema, updateMataKuliahSchema } from '../validations/matakuliah.validation';

export const create = asyncHandler(async (req, res) => {
  const data = await mataKuliahService.create(createMataKuliahSchema.parse(req.body));
  res.status(201).json(data);
});

export const list = asyncHandler(async (_req, res) => {
  res.json(await mataKuliahService.list());
});

export const jadwal = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  res.json(await mataKuliahService.jadwal(id));
});

export const update = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const data = await mataKuliahService.update(id, updateMataKuliahSchema.parse(req.body));
  res.json(data);
});

export const remove = asyncHandler(async (req, res) => {
  const id = idSchema.parse(req.params.id);
  await mataKuliahService.remove(id);
  res.json({ message: 'Mata kuliah berhasil dihapus' });
});
