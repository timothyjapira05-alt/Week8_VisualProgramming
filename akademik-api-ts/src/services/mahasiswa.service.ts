import { prisma } from '../prisma';
import { HttpError } from '../middleware/http-error';
import { formatTanggal, toDate } from '../utils/tanggal';
import type { CreateMahasiswa, UpdateMahasiswa } from '../validations/mahasiswa.validation';
import type { DaftarKelas } from '../validations/kelas.validation';

export const mahasiswaService = {
  create(data: CreateMahasiswa) {
    return prisma.mahasiswa.create({ data });
  },

  list() {
    return prisma.mahasiswa.findMany({ orderBy: { id: 'asc' } });
  },

  update(id: number, data: UpdateMahasiswa) {
    return prisma.mahasiswa.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.mahasiswa.delete({ where: { id } });
  },

  async addToKelas(mahasiswaId: number, input: DaftarKelas) {
    const mahasiswa = await prisma.mahasiswa.findUnique({ where: { id: mahasiswaId } });
    if (!mahasiswa) throw new HttpError(404, 'Mahasiswa tidak ditemukan');

    const mk = await prisma.mataKuliah.findUnique({ where: { id: input.matakuliahId } });
    if (!mk) throw new HttpError(404, 'Mata kuliah tidak ditemukan');

    const kelas = await prisma.kelas.create({
      data: {
        mahasiswaId,
        matakuliahId: input.matakuliahId,
        tanggalKelas: toDate(input.tanggalKelas),
        jamKelas: input.jamKelas,
      },
    });

    return {
      id: kelas.id,
      mahasiswaId: kelas.mahasiswaId,
      matakuliahId: kelas.matakuliahId,
      tanggalKelas: formatTanggal(kelas.tanggalKelas),
      jamKelas: kelas.jamKelas,
    };
  },
};
