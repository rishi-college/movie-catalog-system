import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onEdit, onDelete }) => {
  if (movies.length === 0) {
    return (
      <div className="text-center py-8 text-secondary-text">
        No movies found. Add your first movie above!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {movies.map(movie => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default MovieList;
