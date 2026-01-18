const express = require('express');
const router = express.Router();
const { createWorkout, 
    getWorkouts, 
    getWorkout, 
    updateWorkoutName, 
    deleteWorkout } = require('../controllers/workoutsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
    .get('/', getWorkouts)
    .post('/', createWorkout);

router.route('/:id')
    .get(getWorkout)
    .put(updateWorkoutName)
    .delete(deleteWorkout);

module.exports = router;

