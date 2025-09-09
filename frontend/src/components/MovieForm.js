import React, { useState, useEffect } from 'react';

const MovieForm = ({ movie, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    director: '',
    genre: '',
    release_year: '',
    rating: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (movie) {
      setFormData({
        title: movie.title || '',
        director: movie.director || '',
        genre: movie.genre || '',
        release_year: movie.release_year || '',
        rating: movie.rating || ''
      });
    } else {
      setFormData({
        title: '',
        director: '',
        genre: '',
        release_year: '',
        rating: ''
      });
    }
    setErrors({});
  }, [movie]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.director.trim()) {
      newErrors.director = 'Director is required';
    }
    
    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required';
    }
    
    if (!formData.release_year) {
      newErrors.release_year = 'Release year is required';
    } else if (formData.release_year < 1900 || formData.release_year > 2024) {
      newErrors.release_year = 'Release year must be between 1900 and 2024';
    }
    
    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (formData.rating < 1 || formData.rating > 10) {
      newErrors.rating = 'Rating must be between 1 and 10';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const movieData = {
        title: formData.title.trim(),
        director: formData.director.trim(),
        genre: formData.genre.trim(),
        release_year: parseInt(formData.release_year),
        rating: parseFloat(formData.rating)
      };
      
      onSubmit(movieData);
    }
  };

  return (
    <div className="bg-dark-card rounded-lg p-6 mb-8 border border-dark-border">
      <h2 className="text-2xl font-semibold mb-4 text-accent">
        {movie ? 'Edit Movie' : 'Add New Movie'}
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-3 py-2 bg-dark-bg border rounded-md form-input text-primary-text ${
              errors.title ? 'border-red-500' : 'border-dark-border focus:border-accent'
            }`}
            placeholder="Enter movie title"
          />
          {errors.title && <p className="text-red-400 text-sm mt-1">{errors.title}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Director</label>
          <input
            type="text"
            name="director"
            value={formData.director}
            onChange={handleChange}
            className={`w-full px-3 py-2 bg-dark-bg border rounded-md form-input text-primary-text ${
              errors.director ? 'border-red-500' : 'border-dark-border focus:border-accent'
            }`}
            placeholder="Enter director name"
          />
          {errors.director && <p className="text-red-400 text-sm mt-1">{errors.director}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Genre</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className={`w-full px-3 py-2 bg-dark-bg border rounded-md form-input text-primary-text ${
              errors.genre ? 'border-red-500' : 'border-dark-border focus:border-accent'
            }`}
            placeholder="Enter genre"
          />
          {errors.genre && <p className="text-red-400 text-sm mt-1">{errors.genre}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Release Year</label>
          <input
            type="number"
            name="release_year"
            value={formData.release_year}
            onChange={handleChange}
            min="1900"
            max="2024"
            className={`w-full px-3 py-2 bg-dark-bg border rounded-md form-input text-primary-text ${
              errors.release_year ? 'border-red-500' : 'border-dark-border focus:border-accent'
            }`}
            placeholder="2024"
          />
          {errors.release_year && <p className="text-red-400 text-sm mt-1">{errors.release_year}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Rating</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="1"
            max="10"
            step="0.1"
            className={`w-full px-3 py-2 bg-dark-bg border rounded-md form-input text-primary-text ${
              errors.rating ? 'border-red-500' : 'border-dark-border focus:border-accent'
            }`}
            placeholder="8.5"
          />
          {errors.rating && <p className="text-red-400 text-sm mt-1">{errors.rating}</p>}
        </div>
        
        <div className="md:col-span-2 lg:col-span-5 flex gap-2">
          <button
            type="submit"
            className="bg-accent hover:bg-accent-hover text-primary-text px-6 py-2 rounded-md font-medium transition-colors btn-primary"
          >
            {movie ? 'Update Movie' : 'Add Movie'}
          </button>
          
          {movie && (
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-600 hover:bg-gray-700 text-primary-text px-6 py-2 rounded-md font-medium transition-colors btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MovieForm;
