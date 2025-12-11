import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

let pool;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'refugio_animales',
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  console.log("✅ Pool de conexiones MySQL creado correctamente");

  const testConnection = async () => {
    try {
      const connection = await pool.getConnection();
      console.log("🔌 Conexión a MySQL exitosa");
      connection.release();
    } catch (err) {
      console.error("❌ Error al probar la conexión a MySQL:", err.message);
    }
  };

  testConnection();

} catch (error) {
  console.error("❌ Error crítico al crear el pool MySQL:", error.message);
}

export default pool;
