const mongoose = require('mongoose');

// Stocke quels sièges sont déjà pris pour une séance donnée
const SeatSchema = new mongoose.Schema(
  {
    showtimeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Showtime',
      required: true,
    },
    seatId: {
      type: String,
      required: true,
      // ex: "A1", "H3", "J12"
    },
    type: {
      type: String,
      enum: ['standard', 'vip'],
      default: 'standard',
    },
    isTaken: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index composé pour éviter les doublons siège+séance
SeatSchema.index({ showtimeId: 1, seatId: 1 }, { unique: true });

module.exports = mongoose.model('Seat', SeatSchema);
