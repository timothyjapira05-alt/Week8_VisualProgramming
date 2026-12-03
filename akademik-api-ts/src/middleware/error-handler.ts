import { Prisma } from '@prisma/client';
import { ErrorRequestHandler } from 'express';
import { z, ZodError } from 'zod';
import { HttpError } from './http-error';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const send = (status: number, message: string) => res.status(status).json({ error: message });

  if (error instanceof HttpError) return send(error.status, error.message);

  if (error instanceof ZodError) return send(400, z.prettifyError(error));

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2025') {
      const model = String(error.meta?.modelName ?? '');
      const nama = model === 'MataKuliah' ? 'Mata kuliah' : model === 'Mahasiswa' ? 'Mahasiswa' : 'Data';
      return send(404, `${nama} tidak ditemukan`);
    }
    if (error.code === 'P2002') {
      const target = String(error.meta?.target ?? '');
      if (target.includes('kode')) return send(409, 'Kode mata kuliah sudah dipakai');
      if (target.includes('nim')) return send(409, 'NIM sudah dipakai');
      return send(409, 'Mahasiswa sudah terdaftar di jadwal kelas tersebut');
    }
  }

  if (error instanceof SyntaxError && 'body' in error) return send(400, 'Body JSON tidak valid');

  console.error(error);
  return send(500, 'Internal server error');
};
