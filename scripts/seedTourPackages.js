import dotenv from 'dotenv';
dotenv.config();
console.log('DB_USER:', process.env.DB_USER);

import mysql from 'mysql2/promise';
import { PACKAGES } from '../app/components/packages.js';

async function createConnection() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'travelagency',
  });
  console.log('Connected to MySQL database');
  return connection;
}

async function seedTourPackages() {
  const connection = await createConnection();

  try {
    for (const pkg of PACKAGES) {
      const { PackageName, Destinations, PricePerPerson, DurationDays } = pkg;
      try {
        await connection.query(
          'INSERT INTO TourPackages (PackageName, Destinations, PricePerPerson, DurationDays) VALUES (?, ?, ?, ?)',
          [PackageName, Destinations, PricePerPerson, DurationDays]
        );
        console.log(`Inserted package "${PackageName}"`);
      } catch (insertError) {
        console.error(`Failed to insert package "${PackageName}":`, insertError);
      }
    }
    console.log('TourPackages table seeding completed.');
  } catch (error) {
    console.error('Error seeding TourPackages:', error);
  } finally {
    await connection.end();
  }
}

seedTourPackages();
