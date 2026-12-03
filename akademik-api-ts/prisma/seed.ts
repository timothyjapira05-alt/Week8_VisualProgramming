import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const tgl = (s: string) => new Date(`${s}T00:00:00.000Z`);

async function main() {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE kelas, mahasiswa, matakuliah RESTART IDENTITY CASCADE'
  );

  const web = await prisma.mataKuliah.create({
    data: {
      nama: 'Pemrograman Web',
      kode: 'IF101',
      namaDosen: 'Dr. Budi Santoso',
      imageUrl: 'https://example.com/img/web.jpg',
    },
  });
  const db = await prisma.mataKuliah.create({
    data: {
      nama: 'Basis Data',
      kode: 'IF102',
      namaDosen: 'Dr. Siti Aminah',
      imageUrl: 'https://example.com/img/db.jpg',
    },
  });

  const andi = await prisma.mahasiswa.create({ data: { nama: 'Andi Pratama', nim: '2023001' } });
  const bella = await prisma.mahasiswa.create({ data: { nama: 'Bella Safitri', nim: '2023002' } });
  const citra = await prisma.mahasiswa.create({ data: { nama: 'Citra Dewi', nim: '2023003' } });
  const dimas = await prisma.mahasiswa.create({ data: { nama: 'Dimas Saputra', nim: '2023004' } });
  const eka = await prisma.mahasiswa.create({ data: { nama: 'Eka Wijaya', nim: '2023005' } });

  await prisma.kelas.createMany({
    data: [
      { matakuliahId: web.id, mahasiswaId: andi.id, tanggalKelas: tgl('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: web.id, mahasiswaId: bella.id, tanggalKelas: tgl('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: db.id, mahasiswaId: citra.id, tanggalKelas: tgl('2026-12-08'), jamKelas: '10:00' },
      { matakuliahId: db.id, mahasiswaId: dimas.id, tanggalKelas: tgl('2026-12-08'), jamKelas: '10:00' },
      // Eka mengikuti kedua mata kuliah (2 sesi di Web, untuk uji "tampil sekali")
      { matakuliahId: web.id, mahasiswaId: eka.id, tanggalKelas: tgl('2026-12-07'), jamKelas: '08:00' },
      { matakuliahId: web.id, mahasiswaId: eka.id, tanggalKelas: tgl('2026-12-14'), jamKelas: '08:00' },
      { matakuliahId: db.id, mahasiswaId: eka.id, tanggalKelas: tgl('2026-12-08'), jamKelas: '10:00' },
    ],
  });

  console.log('Seed selesai: 2 mata kuliah, 5 mahasiswa, 7 data kelas');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
