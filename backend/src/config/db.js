import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'foodguide_db',
  port: parseInt(process.env.DB_PORT || '3306'),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool = null;
let isConnected = false;

try {
  pool = mysql.createPool(dbConfig);
  // Test connection asynchronously
  pool.getConnection()
    .then((conn) => {
      console.log('✅ Connected to MySQL Database:', dbConfig.database);
      isConnected = true;
      conn.release();
    })
    .catch((err) => {
      console.warn('⚠️ MySQL not reachable directly (' + err.message + '). Active memory repository enabled.');
      isConnected = false;
    });
} catch (err) {
  console.warn('⚠️ Error initializing MySQL pool:', err.message);
}

export { pool, isConnected };
