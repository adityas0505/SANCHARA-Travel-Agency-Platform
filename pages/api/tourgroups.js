import { createConnection } from '../../app/lib/db.js';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { GroupName, LeaderName, ContactEmail, PhoneNumber, TotalMembers } = req.body;

    if (!GroupName || !LeaderName || !ContactEmail || !PhoneNumber || !TotalMembers) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await createConnection();
      const [result] = await connection.query(
        'INSERT INTO TourGroups (GroupName, LeaderName, ContactEmail, PhoneNumber,TotalMembers) VALUES (?, ?, ?, ?, ?)',
        [GroupName, LeaderName, ContactEmail, PhoneNumber,TotalMembers]
      );
      res.status(201).json({ GroupID: result.insertId });
    } catch (error) {
      console.error('Error inserting into TourGroups:', error);
      if (error.sqlMessage && error.sqlMessage.includes('Group name already exists')) {
        res.status(400).json({ error: 'Group name already exists.' });
      } else {
        res.status(500).json({ error: 'Database insertion error' });
      }
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
