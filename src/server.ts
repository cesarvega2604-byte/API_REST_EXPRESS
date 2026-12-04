import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;
const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`Servidor ControlLabs escuchando en http://localhost:${PORT}`);
});

const shutdown = (signal: string) => {
  console.log(`Recibida señal ${signal}. Cerrando servidor...`);
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
