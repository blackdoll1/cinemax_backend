const Film = require('../models/Film');

// ── GET /api/films ─────────────────────────────────────────────────────────────
// Paramètres optionnels : ?status=now-showing&genre=Action
exports.getAll = async (req, res, next) => {
  try {
    const { status, genre } = req.query;
    const query = {};

    if (status) query.status = status;
    if (genre && genre !== 'Tous') {
      // Recherche insensible à la casse dans le champ genre (multi-valeurs)
      query.genre = { $regex: genre, $options: 'i' };
    }

    const films = await Film.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: films.length,
      data: films,
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/films/:id ─────────────────────────────────────────────────────────
exports.getById = async (req, res, next) => {
  try {
    const film = await Film.findById(req.params.id);

    if (!film) {
      return res.status(404).json({ success: false, message: 'Film introuvable' });
    }

    res.json({ success: true, data: film });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/films ────────────────────────────────────────────────────────────
exports.create = async (req, res, next) => {
  try {
    const film = await Film.create(req.body);
    res.status(201).json({ success: true, data: film });
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/films/:id ─────────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const film = await Film.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!film) {
      return res.status(404).json({ success: false, message: 'Film introuvable' });
    }

    res.json({ success: true, data: film });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/films/:id ──────────────────────────────────────────────────────
exports.remove = async (req, res, next) => {
  try {
    const film = await Film.findByIdAndDelete(req.params.id);

    if (!film) {
      return res.status(404).json({ success: false, message: 'Film introuvable' });
    }

    res.json({ success: true, message: 'Film supprimé avec succès' });
  } catch (err) {
    next(err);
  }
};
