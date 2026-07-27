const Showtime = require('../models/Showtime');

// ── GET /api/showtimes ─────────────────────────────────────────────────────────
exports.getAll = async (req, res, next) => {
  try {
    const showtimes = await Showtime.find().populate('filmId', 'title genre');
    res.json({ success: true, count: showtimes.length, data: showtimes });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/showtimes/film/:filmId ────────────────────────────────────────────
// Toutes les séances d'un film donné
exports.getByFilm = async (req, res, next) => {
  try {
    const showtimes = await Showtime.find({ filmId: req.params.filmId })
      .sort({ date: 1, time: 1 });

    res.json({ success: true, count: showtimes.length, data: showtimes });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/showtimes/:id ─────────────────────────────────────────────────────
exports.getById = async (req, res, next) => {
  try {
    const showtime = await Showtime.findById(req.params.id).populate('filmId', 'title');

    if (!showtime) {
      return res.status(404).json({ success: false, message: 'Séance introuvable' });
    }

    res.json({ success: true, data: showtime });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/showtimes ────────────────────────────────────────────────────────
exports.create = async (req, res, next) => {
  try {
    const showtime = await Showtime.create(req.body);
    res.status(201).json({ success: true, data: showtime });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/showtimes/:id ─────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const showtime = await Showtime.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!showtime) {
      return res.status(404).json({ success: false, message: 'Séance introuvable' });
    }

    res.json({ success: true, data: showtime });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/showtimes/:id ──────────────────────────────────────────────────
exports.remove = async (req, res, next) => {
  try {
    const showtime = await Showtime.findByIdAndDelete(req.params.id);

    if (!showtime) {
      return res.status(404).json({ success: false, message: 'Séance introuvable' });
    }

    res.json({ success: true, message: 'Séance supprimée avec succès' });
  } catch (err) {
    next(err);
  }
};
