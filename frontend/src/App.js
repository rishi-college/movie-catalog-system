import React, { useState, useEffect } from 'react';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import './App.css';

const API_BASE_URL = 'http://localhost:3001';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/movies`);
      const data = await response.json();
      setMovies(data);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const addMovie = async (movieData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to add movie');
      }

      const newMovie = await response.json();
      setMovies(prevMovies => [newMovie, ...prevMovies]);
    } catch (error) {
      console.error('Error adding movie:', error);
      throw error;
    }
  };

  const updateMovie = async (id, movieData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update movie');
      }

      const updatedMovie = await response.json();
      setMovies(prevMovies => 
        prevMovies.map(movie => 
          movie.id === id ? updatedMovie : movie
        )
      );
    } catch (error) {
      console.error('Error updating movie:', error);
      throw error;
    }
  };

  const deleteMovie = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete movie');
      }

      setMovies(prevMovies => prevMovies.filter(movie => movie.id !== id));
    } catch (error) {
      console.error('Error deleting movie:', error);
      throw error;
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
  };

  const handleCancelEdit = () => {
    setEditingMovie(null);
  };

  const handleSubmit = async (movieData) => {
    try {
      if (editingMovie) {
        await updateMovie(editingMovie.id, movieData);
        setEditingMovie(null);
      } else {
        await addMovie(movieData);
      }
    } catch (error) {
      alert('Error saving movie. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-primary-text">
      <div className="container mx-auto px-4 py-8">
        {}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-accent mb-2">Movie Catalog System</h1>
          <p className="text-secondary-text">Manage your movie collection</p>
        </div>

        {}
        <MovieForm
          movie={editingMovie}
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
        />

        {}
        <div className="bg-dark-card rounded-lg p-6 border border-dark-border">
          <h2 className="text-2xl font-semibold mb-4 text-accent">Movies List</h2>
          
          {loading ? (
            <div className="text-center py-8 text-secondary-text">
              Loading movies...
            </div>
          ) : movies.length === 0 ? (
            <div className="text-center py-8 text-secondary-text">
              No movies found. Add your first movie above!
            </div>
          ) : (
            <MovieList
              movies={movies}
              onEdit={handleEdit}
              onDelete={deleteMovie}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
