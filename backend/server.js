import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import routes from './routes/index.js';
import pool from './config/db.js';
import { Role } from './models/Role.js';
import refugioRoutes from "./routes/refugioRoutes.js";
import especieRoutes from "./routes/especieRoutes.js";
import razaRoutes from "./routes/razaRoutes.js";
import estadoAnimalRoutes from "./routes/estadoAnimalRoutes.js";
import vacunaRoutes from "./routes/vacunaRoutes.js";
import animalRoutes from "./routes/animalRoutes.js";
import animalVacunaRoutes from "./routes/animalVacunaRoutes.js";
import adopcionesRoutes from "./routes/adopciones.routes.js";
import historialRoutes from "./routes/historial_medico.routes.js";




dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// MIDDLEWARES
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// RUTAS API
app.use('/api', routes);
app.use("/api/refugios", refugioRoutes);
app.use("/api/especies", especieRoutes);
app.use("/api/razas", razaRoutes);
app.use("/api/estados", estadoAnimalRoutes);
app.use("/api/vacunas", vacunaRoutes);
app.use("/api/animales", animalRoutes);
app.use("/api/animales-vacunas", animalVacunaRoutes);
app.use("/api/adopciones", adopcionesRoutes);
app.use("/api/historial_medico", historialRoutes);


app.use('/', express.static(path.join(__dirname, '../frontend/pages')));
app.use('/js', express.static(path.join(__dirname, '../frontend/js')));
app.use('/css', express.static(path.join(__dirname, '../frontend/css')));

// HEALTH CHECK
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Iniciar servidor
const start = async () => {
  try {
    // verificar conexión con db.js
    await pool.getConnection();
    console.log('Conectado a MySQL (pool)');

    // asegurar roles por defecto
    await Role.ensureDefaultRoles();
    console.log('Roles por defecto verificados');

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
      console.log(`Abre ahora: http://localhost:${PORT}/register.html`);
    });
  } catch (err) {
    console.error('Error iniciando la app:', err);
    process.exit(1);
  }
};

start();
