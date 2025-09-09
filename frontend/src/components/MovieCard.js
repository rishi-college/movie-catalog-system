import React from 'react';

const MovieCard = ({ movie, onEdit, onDelete }) => {
  const handleEdit = () => {
    onEdit(movie);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      onDelete(movie.id);
    }
  };

  return (
    <div className="bg-dark-bg border border-dark-border rounded-lg p-4 hover:border-accent transition-colors movie-card">
      <div className="mb-3">
        <h3 className="text-xl font-semibold text-accent mb-1">{movie.title}</h3>
        <p className="text-secondary-text text-sm">by {movie.director}</p>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <span className="text-secondary-text">Genre:</span>
          <span className="text-primary-text">{movie.genre}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-secondary-text">Year:</span>
          <span className="text-primary-text">{movie.release_year}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-secondary-text">Rating:</span>
          <span className="text-primary-text">{movie.rating}/10</span>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={handleEdit}
          className="flex-1 bg-edit-btn hover:bg-edit-btn-hover text-primary-text px-3 py-2 rounded text-sm transition-colors btn-primary"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 bg-delete-btn hover:bg-delete-btn-hover text-primary-text px-3 py-2 rounded text-sm transition-colors btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
