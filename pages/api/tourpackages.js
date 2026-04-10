import { createConnection } from '../../app/lib/db';

export default async function handler(req, res) {
  const connection = await createConnection();

  if (req.method === 'GET') {
    try {
      const [rows] = await connection.query('SELECT * FROM TourPackages');
      // Transform ImgUrl to remove leading './' if present and prepend '/assets/' if local path
      const transformedRows = rows.map(row => {
        let imgUrl = row.ImgUrl;
        if (imgUrl && imgUrl.startsWith('./assets/')) {
          imgUrl = imgUrl.substring(1); // remove only the leading '.' to make it '/assets/...'
        } else if (imgUrl && imgUrl.startsWith('./')) {
          imgUrl = imgUrl.substring(2);
        }
        // Do not prepend '/assets/' if imgUrl starts with 'http', '/', or '/images/'
        if (imgUrl && !imgUrl.startsWith('http') && !imgUrl.startsWith('/') && !imgUrl.startsWith('/images/')) {
          imgUrl = '/assets/' + imgUrl;
        }
        return { ...row, ImgUrl: imgUrl };
      });
      res.status(200).json(transformedRows);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch tour packages' });
    }
  } else if (req.method === 'POST') {
    let { PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays } = req.body;
    if (!PackageName || !ImgUrl || !Destinations || !PricePerPerson || !DurationDays) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    // Normalize ImgUrl: remove leading './' or '/' if present
    if (ImgUrl.startsWith('./')) {
      ImgUrl = ImgUrl.substring(2);
    } else if (ImgUrl.startsWith('/')) {
      ImgUrl = ImgUrl.substring(1);
    }
    try {
      const [result] = await connection.query(
        'INSERT INTO TourPackages (PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays) VALUES (?, ?, ?, ?, ?)',
        [PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays]
      );
      res.status(201).json({ PackageID: result.insertId, PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create tour package' });
    }
  } else if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) {
      return res.status(400).json({ error: 'Package ID is required for deletion' });
    }
    try {
      const connection = await createConnection();
      const [result] = await connection.query('DELETE FROM TourPackages WHERE PackageID = ?', [id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Package not found' });
      }
      res.status(200).json({ message: 'Package deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete package' });
    }
  } else if (req.method === 'PUT') {
    let { PackageID, PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays } = req.body;
    if (!PackageID || !PackageName || !ImgUrl || !Destinations || !PricePerPerson || !DurationDays) {
      return res.status(400).json({ error: 'Missing required fields for update' });
    }
    // Normalize ImgUrl: remove leading './' or '/' if present
    if (ImgUrl.startsWith('./')) {
      ImgUrl = ImgUrl.substring(2);
    } else if (ImgUrl.startsWith('/')) {
      ImgUrl = ImgUrl.substring(1);
    }
    try {
      const connection = await createConnection();
      const [result] = await connection.query(
        'UPDATE TourPackages SET PackageName = ?, ImgUrl = ?, Destinations = ?, PricePerPerson = ?, DurationDays = ? WHERE PackageID = ?',
        [PackageName, ImgUrl, Destinations, PricePerPerson, DurationDays, PackageID]
      );
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Package not found' });
      }
      res.status(200).json({ message: 'Package updated successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update package' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST', 'DELETE', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
