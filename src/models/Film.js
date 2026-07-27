const mongoose = require('mongoose');

const FilmSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    genre: {
      type: String,
      required: [true, 'Le genre est obligatoire'],
      // ex: "Action, Science-Fiction" — multi-genres séparés par virgule
    },
    duration: {
      type: Number,
      required: [true, 'La durée est obligatoire'],
      // en minutes
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    posterUrl: {
      type: String,
      default: '',
    },
    releaseDate: {
      type: String, // format "YYYY-MM-DD"
    },
    director: {
      type: String,
      trim: true,
    },
    cast: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['now-showing', 'coming-soon', 'in-production'],
      default: 'now-showing',
    },
  },
  {
    timestamps: true, // ajoute createdAt et updatedAt automatiquement
  }
);

module.exports = mongoose.model('Film', FilmSchema);
