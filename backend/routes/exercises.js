const express = require('express');
const router = express.Router();
const { addExercise,
    updateExercise,
    deleteExercise
 } = require('../controllers/exercisesController');

router.post('/', addExercise);
router.put('/exerciseId', updateExercise);
router.delete('/exerciseId', deleteExercise);

module.exports = router;

