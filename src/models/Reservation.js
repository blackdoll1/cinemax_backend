const mongoose = require('mongoose');

// Sous-schéma pour chaque siège réservé
const SeatSchema = new mongoose.Schema(
  {
    seatId:  { type: String, required: true }, // ex: "H3"
    type:    { type: String, enum: ['standard', 'vip'], default: 'standard' },
    price:   { type: Number, required: true },
  },
  { _id: false } // pas d'_id auto pour les sous-documents
);

const ReservationSchema = new mongoose.Schema(
  {
    filmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Film',
      required: [true, 'Le film est obligatoire'],
    },
    showtimeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Showtime',
      required: [true, 'La séance est obligatoire'],
    },
    seats: {
      type: [SeatSchema],
      validate: {
        validator: (v) => v.length >= 1 && v.length <= 6,
        message: 'Une réservation doit contenir entre 1 et 6 sièges',
      },
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Reservation', ReservationSchema);
