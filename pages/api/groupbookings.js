import { createConnection } from '../../app/lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const {
      GroupID,
      PackageID,
      BookingDate,
      TravelDate,
      ReturnDate,
      TotalAmount,
      PaymentMethod,
    } = req.body;

    if (
      !GroupID ||
      !PackageID ||
      !BookingDate ||
      !TravelDate ||
      !TotalAmount ||
      !PaymentMethod
    ) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await createConnection();
      const [result] = await connection.query(
        `INSERT INTO GroupBookings 
          (GroupID, PackageID, BookingDate, TravelDate, ReturnDate, TotalAmount) 
          VALUES (?, ?, ?, ?, ?, ?)`,
        [GroupID, PackageID, BookingDate, TravelDate, ReturnDate || null, TotalAmount]
      );

      const bookingId = result.insertId;
      const paymentDate = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

      await connection.query(
        `INSERT INTO Payments (BookingID, PaymentDate, PaymentMethod) VALUES (?, ?, ?)`,
        [bookingId, paymentDate, PaymentMethod]
      );

      // Update booking status to confirmed
      await connection.query(
        `UPDATE GroupBookings SET Status = ? WHERE BookingID = ?`,
        ['confirmed', bookingId]
      );

      res.status(201).json({ BookingID: bookingId });
    } catch (error) {
      console.error('Failed to create group booking or payment:', error);
      if (error.sqlMessage && error.sqlMessage.includes('Group name already exists')) {
        res.status(400).json({ error: 'Group name already exists.' });
      } else {
        res.status(500).json({ error: 'Failed to create group booking or payment' });
      }
    }
  } else if (req.method === 'GET') {
    try {
      const connection = await createConnection();
      const [rows] = await connection.query(
        `SELECT BookingID, GroupID, PackageID, BookingDate, TravelDate, ReturnDate, TotalAmount, Status 
         FROM GroupBookings WHERE Status = 'confirmed'`
      );
      res.status(200).json(rows);
    } catch (error) {
      console.error('Failed to fetch group bookings:', error);
      res.status(500).json({ error: 'Failed to fetch group bookings' });
    }
  } else if (req.method === 'PUT') {
    const {
      BookingID,
      GroupID,
      PackageID,
      BookingDate,
      TravelDate,
      ReturnDate,
      TotalAmount,
      PaymentMethod,
    } = req.body;

    if (
      !BookingID ||
      !GroupID ||
      !PackageID ||
      !BookingDate ||
      !TravelDate ||
      !TotalAmount ||
      !PaymentMethod
    ) {
      return res.status(400).json({ error: 'Missing required fields for update' });
    }

    try {
      const connection = await createConnection();
      await connection.query(
        `UPDATE GroupBookings SET GroupID = ?, PackageID = ?, BookingDate = ?, TravelDate = ?, ReturnDate = ?, TotalAmount = ? WHERE BookingID = ?`,
        [GroupID, PackageID, BookingDate, TravelDate, ReturnDate || null, TotalAmount, BookingID]
      );

      await connection.query(
        `UPDATE Payments SET PaymentMethod = ? WHERE BookingID = ?`,
        [PaymentMethod, BookingID]
      );

      res.status(200).json({ message: 'Booking updated successfully' });
    } catch (error) {
      console.error('Failed to update booking:', error);
      res.status(500).json({ error: 'Failed to update booking' });
    }
  } else {
    res.setHeader('Allow', ['POST', 'GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
