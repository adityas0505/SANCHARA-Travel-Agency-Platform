import { createConnection } from '../../app/lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ error: 'Missing email query parameter' });
    }

    console.log('Fetching bookings for email:', email);

    try {
      const connection = await createConnection();

      const [rows] = await connection.query(
        `SELECT gb.BookingID, gb.BookingDate, gb.TravelDate, gb.ReturnDate, gb.TotalAmount,
                tg.GroupName, tg.LeaderName, tg.ContactEmail, tg.PhoneNumber,
                tp.PackageID, tp.PackageName, tp.PricePerPerson, tp.DurationDays, tp.ImgUrl, tp.Destinations
         FROM GroupBookings gb
         JOIN TourGroups tg ON gb.GroupID = tg.GroupID
         JOIN TourPackages tp ON gb.PackageID = tp.PackageID
        WHERE LOWER(tg.ContactEmail) = LOWER(?) AND (gb.Status IS NULL OR gb.Status != 'canceled')`,
        [email]
      );

      console.log('Number of bookings found:', rows.length);

      res.status(200).json(rows);
    } catch (error) {
      console.error('Failed to fetch user bookings:', error);
      res.status(500).json({ error: 'Failed to fetch user bookings' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
