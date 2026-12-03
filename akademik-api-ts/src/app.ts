import express from 'express';
import mahasiswaRoutes from './routes/mahasiswa.routes';
import matakuliahRoutes from './routes/matakuliah.routes';
import { errorHandler } from './middleware/error-handler';

const app = express();

app.use(express.json());
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/matakuliah', matakuliahRoutes);
app.use((_req, res) => {
  res.status(404).json({ error: 'Route tidak ditemukan' });
});
app.use(errorHandler);

export default app;