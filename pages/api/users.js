import { createConnection } from '../../app/lib/db';

export default async function handler(req, res) {
  const connection = await createConnection();

  if (req.method === 'GET') {
    try {
      const [rows] = await connection.execute('SELECT * FROM Users');
      res.status(200).json(rows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  } else if (req.method === 'POST') {
    const { name, email } = req.body;

    if (!name || !email) {
      res.status(400).json({ error: 'Missing required user fields: name and email' });
      return;
    }

    try {
      // Insert or update user info in the Users table
      const query = `
        INSERT INTO Users (Name, Email)
        VALUES (?, ?)
        ON DUPLICATE KEY UPDATE
          Name = VALUES(Name)
      `;
      await connection.execute(query, [name, email]);
      res.status(200).json({ message: 'User info saved successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to save user info' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
