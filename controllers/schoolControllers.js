const db = require('../db');

// Haversine Formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in KM
};

exports.addSchool = (req, res) => {
    const { name, address, latitude, longitude } = req.body;
    if (!name || !address || !latitude || !longitude) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const sql = `INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)`;
    // db.query(sql, [name, address, latitude, longitude], (err, result) => {
    //     if (err) return res.status(500).json({ error: 'Database error' });
    //     res.status(201).json({ message: 'School added successfully' });
    // });
    db.query(sql, [name, address, latitude, longitude], (err, result) => {
        if (err) {
            console.error('MySQL Insert Error:', err); 
            return res.status(500).json({ error: 'Database error', details: err.message });
        }
        res.status(201).json({ message: 'School added successfully' });
    });

};

exports.listSchools = (req, res) => {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    if (!userLat || !userLon) {
        return res.status(400).json({ error: 'Latitude and Longitude are required.' });
    }

    const sql = `SELECT * FROM schools`;
    db.query(sql, (err, schools) => {
        // if (err) return res.status(500).json({ error: 'Database error' });
        if (err) {
            console.error('MySQL Error:', err); 
            return res.status(500).json({ error: 'Database error', details: err.message });
        }


        const sorted = schools.map(school => ({
            ...school,
            distance: calculateDistance(userLat, userLon, school.latitude, school.longitude)
        })).sort((a, b) => a.distance - b.distance);

        res.json(sorted);
    });
};
