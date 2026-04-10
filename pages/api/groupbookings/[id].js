import { createConnection } from '../../../app/lib/db';

export default async function handler(req, res) {
  const { id } = req.query; // Assuming this is the BookingID

  if (req.method === 'DELETE') {
    if (!id) {
      return res.status(400).json({ error: 'Missing booking ID' });
    }

    try {
      const connection = await createConnection();

      // Mark booking as canceled
      const cancellationDate = new Date().toISOString().split('T')[0];
      const [result] = await connection.query('UPDATE GroupBookings SET Status = ? WHERE BookingID = ?', ['canceled', id]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Booking not found' });
      }

      // Insert cancellation record
      await connection.query('INSERT INTO Cancellations (BookingID, CancellationDate) VALUES (?, ?)', [id, cancellationDate]);

      res.status(200).json({ message: 'Booking canceled successfully' });
    } catch (error) {
      console.error('Failed to cancel booking:', error);
      res.status(500).json({ error: 'Failed to cancel booking' });
    }
  } else {
    res.setHeader('Allow', ['DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
