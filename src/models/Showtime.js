const mongoose = require('mongoose');

const ShowtimeSchema = new mongoose.Schema(
  {
    filmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Film',
      required: [true, 'Le film est obligatoire'],
    },
    date: {
      type: String,
      required: [true, 'La date est obligatoire'],
      // format "YYYY-MM-DD"
    },
    time: {
      type: String,
      required: [true, 'L\'heure est obligatoire'],
      // format "HH:MM"
    },
    room: {
      type: String,
      required: [true, 'La salle est obligatoire'],
      // ex: "Salle 1"
    },
    price: {
      type: Number,
      required: [true, 'Le prix est obligatoire'],
      min: 0,
    },
    availableSeats: {
      type: Number,
      default: 120, // 10 rangées × 12 sièges
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Showtime', ShowtimeSchema);
