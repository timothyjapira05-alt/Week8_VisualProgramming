import { prisma } from '../prisma';
import { formatTanggal } from '../utils/tanggal';
import type { CreateMataKuliah, UpdateMataKuliah } from '../validations/matakuliah.validation';

type MahasiswaRingkas = { id: number; nama: string; nim: string };

export const mataKuliahService = {
  create(data: CreateMataKuliah) {
    return prisma.mataKuliah.create({ data });
  },

  // Semua mata kuliah + mahasiswa (tiap mahasiswa hanya sekali per mata kuliah)
  async list() {
    const rows = await prisma.mataKuliah.findMany({
      orderBy: { id: 'asc' },
      include: { kelas: { include: { mahasiswa: true }, orderBy: { mahasiswaId: 'asc' } } },
    });

    return rows.map(({ kelas, ...mk }) => {
      const unik = new Map<number, MahasiswaRingkas>();
      for (const k of kelas) {
        if (!unik.has(k.mahasiswaId)) {
          const { id, nama, nim } = k.mahasiswa;
          unik.set(k.mahasiswaId, { id, nama, nim });
        }
      }
      return { ...mk, mahasiswa: [...unik.values()] };
    });
  },

  // Jadwal kelas (tanggal + jam) berdasarkan ID mata kuliah
  async jadwal(id: number) {
    const { kelas, ...mk } = await prisma.mataKuliah.findUniqueOrThrow({
      where: { id },
      include: {
        kelas: {
          include: { mahasiswa: true },
          orderBy: [{ tanggalKelas: 'asc' }, { jamKelas: 'asc' }],
        },
      },
    });

    const sesi = new Map<string, { tanggalKelas: string; jamKelas: string; mahasiswa: MahasiswaRingkas[] }>();
    for (const k of kelas) {
      const tanggalKelas = formatTanggal(k.tanggalKelas);
      const key = `${tanggalKelas} ${k.jamKelas}`;
      if (!sesi.has(key)) sesi.set(key, { tanggalKelas, jamKelas: k.jamKelas, mahasiswa: [] });
      const { id: mid, nama, nim } = k.mahasiswa;
      sesi.get(key)!.mahasiswa.push({ id: mid, nama, nim });
    }

    return { matakuliah: mk, jadwal: [...sesi.values()] };
  },

  update(id: number, data: UpdateMataKuliah) {
    return prisma.mataKuliah.update({ where: { id }, data });
  },

  remove(id: number) {
    return prisma.mataKuliah.delete({ where: { id } });
  },
};
