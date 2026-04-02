const express = require('express');
const router = express.Router();
const { createWorkout, 
    getWorkouts, 
    getWorkout, 
    updateWorkoutName, 
    deleteWorkout } = require('../controllers/workoutsController');
const { protect } = require('../middleware/auth');
const exerciseRoutes = require('./exercises');

router.use(protect);

// workout routes
router.route('/')
    .get(getWorkouts)
    .post(createWorkout);

router.route('/:workoutId')
    .get(getWorkout)
    .put(updateWorkoutName)
    .delete(deleteWorkout);

// mounting exercise routes
router.use('/:workoutId/exercises', exerciseRoutes);

module.exports = router;

