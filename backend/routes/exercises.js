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

/*


{
  "name": "Tricep pulldowns",
  "weight": 44,
  "sets": 3,
  "currentReps": 6,
  "maxReps": 8
}
        Chest and Triceps
    "_id": "69878ed126492f5538aed739"
        Chest Press
      "_id": "69878ed126492f5538aed73a"
*/