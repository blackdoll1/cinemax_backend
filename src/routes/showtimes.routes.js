const router = require('express').Router();
const {
  getAll,
  getByFilm,
  getById,
  create,
  update,
  remove,
} = require('../controllers/showtimes.controller');

// GET  /api/showtimes           → toutes les séances
// POST /api/showtimes           → créer une séance
router.route('/').get(getAll).post(create);

// GET /api/showtimes/film/:filmId → séances d'un film
router.get('/film/:filmId', getByFilm);

// GET    /api/showtimes/:id     → une séance
// PUT    /api/showtimes/:id     → modifier
// DELETE /api/showtimes/:id     → supprimer
router.route('/:id').get(getById).put(update).delete(remove);

module.exports = router;
