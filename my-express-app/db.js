const mysql = require('mysql2/promise');
require('dotenv').config();

let connection;

async function createConnection() {
  if (!connection) {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'root',
      database: process.env.DB_NAME || 'travelagency',
    });
    console.log('Connected to MySQL database');
  }
  return connection;
}

module.exports = { createConnection };
