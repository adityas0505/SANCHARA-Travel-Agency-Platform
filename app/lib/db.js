import mysql from 'mysql2/promise'

let connection;
export const createConnection = async () => {
    if (!connection) {
        try {
            connection = await mysql.createConnection({
                host: 'localhost',
                user: 'root',
                password: 'root',
                database: 'travelagency'
            });
            console.log('Database connected successfully');
        } catch (error) {
            console.error('Database connection failed:', error);
            throw error;
        }
    }
    return connection;
}
