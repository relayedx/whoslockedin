const express = require('express');
const router = express.Router({ mergeParams:true });
const { addExercise,
    updateExercise,
    deleteExercise } = require('../controllers/exercisesController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/', addExercise);
router.put('/:exerciseId', updateExercise);
router.delete('/:exerciseId', deleteExercise);

module.exports = router;

