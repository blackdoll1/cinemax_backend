const router = require('express').Router();
const {
  getAll,
  getById,
  create,
  update,
  remove,
} = require('../controllers/films.controller');

// GET  /api/films           → tous les films (filtres: ?status=&genre=)
// POST /api/films           → créer un film
router.route('/').get(getAll).post(create);

// GET    /api/films/:id     → un film
// PUT    /api/films/:id     → modifier un film
// DELETE /api/films/:id     → supprimer un film
router.route('/:id').get(getById).put(update).delete(remove);

module.exports = router;
