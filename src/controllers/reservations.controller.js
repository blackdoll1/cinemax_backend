const Reservation = require('../models/Reservation');
const Showtime    = require('../models/Showtime');
const Seat        = require('../models/Seat');

// ── POST /api/reservations ─────────────────────────────────────────────────────
exports.create = async (req, res, next) => {
  try {
    const { filmId, showtimeId, seats, totalPrice } = req.body;

    // 1. Vérifier que la séance existe
    const showtime = await Showtime.findById(showtimeId);
    if (!showtime) {
      return res.status(404).json({ success: false, message: 'Séance introuvable' });
    }

    // 2. Vérifier qu'aucun siège demandé n'est déjà pris
    const seatIds = seats.map((s) => s.seatId);
    const alreadyTaken = await Seat.find({
      showtimeId,
      seatId: { $in: seatIds },
      isTaken: true,
    });

    if (alreadyTaken.length > 0) {
      const takenIds = alreadyTaken.map((s) => s.seatId).join(', ');
      return res.status(400).json({
        success: false,
        message: `Les sièges suivants sont déjà pris : ${takenIds}`,
      });
    }

    // 3. Créer la réservation
    const reservation = await Reservation.create({
      filmId,
      showtimeId,
      seats,
      totalPrice,
    });

    // 4. Marquer les sièges comme occupés
    await Seat.insertMany(
      seatIds.map((seatId) => ({
        showtimeId,
        seatId,
        type: seats.find((s) => s.seatId === seatId)?.type || 'standard',
        isTaken: true,
      }))
    );

    // 5. Décrémenter les places disponibles
    await Showtime.findByIdAndUpdate(showtimeId, {
      $inc: { availableSeats: -seats.length },
    });

    res.status(201).json({ success: true, data: reservation });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/reservations ──────────────────────────────────────────────────────
exports.getAll = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('filmId', 'title posterUrl')
      .populate('showtimeId', 'date time room')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reservations.length, data: reservations });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/reservations/:id ──────────────────────────────────────────────────
exports.getById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('filmId', 'title genre duration posterUrl')
      .populate('showtimeId', 'date time room price');

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Réservation introuvable' });
    }

    res.json({ success: true, data: reservation });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/reservations/:id ───────────────────────────────────────────────
exports.cancel = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Réservation introuvable' });
    }

    // Libérer les sièges
    const seatIds = reservation.seats.map((s) => s.seatId);
    await Seat.deleteMany({ showtimeId: reservation.showtimeId, seatId: { $in: seatIds } });

    // Remettre les places disponibles
    await Showtime.findByIdAndUpdate(reservation.showtimeId, {
      $inc: { availableSeats: seatIds.length },
    });

    res.json({ success: true, message: 'Réservation annulée', data: reservation });
  } catch (err) {
    next(err);
  }
};
