const Workout = require('../models/workout');

// @desc    Create new workout
// @route   POST /api/workouts
// @access  Private
const createWorkout = async (req, res) => {
    // first we want to take the user and create the workout
    try {
        const { workoutName, exercises } = req.body;

        // input validation
        if (!workoutName) {
           return res.status(400).json({ error: 'please provide a workout name' });
        }

        // create workout
        const workout = await Workout.create({
            user: req.user.id,
            workoutName,
            exercises: exercises || []
        });
        res.status(201).json(workout);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Get all workouts
// @route   GET /api/workouts
// @access Private
const getWorkouts = async (req, res) => {
    // get all workouts from user
    try {
        const workouts = await Workout.find({ 
            user: req.user.id 
        }).sort({ createdAt: -1 }); // sort for LIFO

        res.json(workouts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc     Get single workout by ID
// @route    GET /api/workouts/:id
// @access  Private
const getWorkout = async (req, res) => {
    // get requested workout
    try {
        const workout = await Workout.findOne({
            _id: req.params.workoutId,
            user: req.user.id
        })

        if (!workout) {
            return res.status(400).json({ error: 'workout not found' });
        }

        res.json(workout);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Update workout
// @route   PUT /api/workouts/:id
// @access  Private
const updateWorkoutName = async (req, res) => {
    try {
        // validate requested workoutName change
        if (!req.body.workoutName) {
            return res.status(400).json({ error: 'invalid workout name' })
        }

        // find requested WorkoutName to update 
        const workout = await Workout.findOne({
            _id: req.params.workoutId,
            user: req.user.id
        });

        // validate whether workout exists
        if (!workout) {
            return res.status(404).json({ error: 'workout not found' });
        }

        // replace current WorkoutName with updated WorkoutName from request
        workout.workoutName = req.body.workoutName;
        await workout.save();
        
        res.json(workout);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

// @desc      Delete workout
// @route     DELETE /api/workouts/:id
// @access   Private
const deleteWorkout = async (req, res) => {
    try {
        // find workout to delete
        const workout = await Workout.findOne({
            _id: req.params.workoutId,
            user: req.user.id
        });

        // validate
        if (!workout) {
            return res.status(404).json('workout not found');
        }

        // find and delete
        await Workout.findByIdAndDelete(req.params.workoutId);

        res.json({message: 'workout deleted successfully', _id: req.params.workoutId})

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createWorkout,
    getWorkouts,
    getWorkout,
    updateWorkoutName,
    deleteWorkout
};