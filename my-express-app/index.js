const express = require('express');
const { createConnection } = require('./db');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', async (req, res) => {
  try {
    const connection = await createConnection();
    const [rows] = await connection.execute('SELECT NOW() AS now');
    res.json({ message: 'Connected to database', time: rows[0].now });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
