import { createConnection } from '../../app/lib/db';

export default async function handler(req, res) {
  const connection = await createConnection();

  if (req.method === 'GET') {
    try {
      const [rows] = await connection.query('SELECT DestinationID, Name FROM Destinations');
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch destinations' });
    }
  } else if (req.method === 'POST') {
    const { Name } = req.body;
    if (!Name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
      const [result] = await connection.query(
        'INSERT INTO Destinations (Name) VALUES (?)',
        [Name]
      );
      res.status(201).json({ DestinationID: result.insertId, Name });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create destination' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
