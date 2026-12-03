-- CreateTable
CREATE TABLE "matakuliah" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kode" TEXT NOT NULL,
    "namaDosen" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,

    CONSTRAINT "matakuliah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mahasiswa" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "nim" TEXT NOT NULL,

    CONSTRAINT "mahasiswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kelas" (
    "id" SERIAL NOT NULL,
    "matakuliahId" INTEGER NOT NULL,
    "mahasiswaId" INTEGER NOT NULL,
    "tanggalKelas" DATE NOT NULL,
    "jamKelas" VARCHAR(5) NOT NULL,

    CONSTRAINT "kelas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "matakuliah_kode_key" ON "matakuliah"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "mahasiswa_nim_key" ON "mahasiswa"("nim");

-- CreateIndex
CREATE INDEX "kelas_mahasiswaId_idx" ON "kelas"("mahasiswaId");

-- CreateIndex
CREATE UNIQUE INDEX "kelas_matakuliahId_mahasiswaId_tanggalKelas_jamKelas_key" ON "kelas"("matakuliahId", "mahasiswaId", "tanggalKelas", "jamKelas");

-- AddForeignKey
ALTER TABLE "kelas" ADD CONSTRAINT "kelas_matakuliahId_fkey" FOREIGN KEY ("matakuliahId") REFERENCES "matakuliah"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kelas" ADD CONSTRAINT "kelas_mahasiswaId_fkey" FOREIGN KEY ("mahasiswaId") REFERENCES "mahasiswa"("id") ON DELETE CASCADE ON UPDATE CASCADE;
