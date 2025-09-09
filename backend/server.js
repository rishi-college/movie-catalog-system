const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const config = require('./config');

const app = express();
const PORT = config.port;

// Create connection pool
const pool = mysql.createPool({
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Get promise-based connection
const promisePool = pool.promise();


// Middleware
app.use(cors());
app.use(express.json());

// Routes

// GET /movies - Retrieve all movies
app.get('/movies', async (req, res) => {
  try {
    const [rows] = await promisePool.execute('SELECT * FROM movies ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching movies:', error);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

// POST /movies - Add a new movie
app.post('/movies', async (req, res) => {
  try {
    const { title, director, genre, release_year, rating } = req.body;
    
    if (!title || !director || !genre || !release_year || !rating) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const [result] = await promisePool.execute(
      'INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)',
      [title, director, genre, release_year, rating]
    );

    res.status(201).json({
      id: result.insertId,
      title,
      director,
      genre,
      release_year,
      rating,
      message: 'Movie added successfully'
    });
  } catch (error) {
    console.error('Error adding movie:', error);
    res.status(500).json({ error: 'Failed to add movie' });
  }
});

// PUT /movies/:id - Update an existing movie
app.put('/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, genre, release_year, rating } = req.body;

    if (!title || !director || !genre || !release_year || !rating) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const [result] = await promisePool.execute(
      'UPDATE movies SET title = ?, director = ?, genre = ?, release_year = ?, rating = ? WHERE id = ?',
      [title, director, genre, release_year, rating, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    res.json({
      id: parseInt(id),
      title,
      director,
      genre,
      release_year,
      rating,
      message: 'Movie updated successfully'
    });
  } catch (error) {
    console.error('Error updating movie:', error);
    res.status(500).json({ error: 'Failed to update movie' });
  }
});

// DELETE /movies/:id - Delete movie
app.delete('/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await promisePool.execute('DELETE FROM movies WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    console.error('Error deleting movie:', error);
    res.status(500).json({ error: 'Failed to delete movie' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
