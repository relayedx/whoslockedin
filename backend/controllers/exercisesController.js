const Workout = require('../models/workout');

// @desc     Add exercise to workout
// @route    POST /api/workouts/:workoutId/exercises
// @access  Private
const addExercise = async (req, res) => {
    try {
        const { name, weight, sets, currentReps, maxReps } = req.body;

        // validate input
        if (!name) {
            return res.status(400).json({ error: 'invalid exercise name' });
        }

        // find workout that we want to add exercise to
        const workout = await Workout.findOne({ 
            user: req.user.id, 
            _id: req.params.workoutId  
        });

        if (!workout) {
            return res.status(404).json({ error: 'workout not found' });
        }

        workout.exercises.push({
            name: name,
            weight: weight || null,
            sets: sets || null,
            currentReps: currentReps || null,
            maxReps: maxReps || null
        })

        // save and respond with saved workout/exercise
        await workout.save();
        res.json(workout);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

// @desc      Update exercise
// @route     PUT /api/workouts/:workoutId/exercises/:exerciseId
// @access   Private
const updateExercise = async (req, res) => {
    try {
        // find workout
        const workout = await Workout.findOne({ 
            user: req.user.id,
            _id: req.params.workoutId
        });
        
        // validate workout
        if (!workout) {
            return res.status(404).json({ error: 'workout not found' });
        }

        // find exercise to update from req
        const exercise = workout.exercises.id(req.params.exerciseId);

        // validate exercise
        if (!exercise) {
            return res.status(404).json({ error:'exercise not found' });
        }

        // update exercise
        if (req.body.name) exercise.name = req.body.name;
        if (req.body.weight !== undefined) exercise.weight = req.body.weight;
        if (req.body.sets !== undefined) exercise.sets = req.body.sets;
        if (req.body.currentReps !== undefined) exercise.currentReps = req.body.currentReps;
        if (req.body.maxReps !== undefined) exercise.maxReps = req.body.maxReps;

        // save and respond with workout
        await workout.save();
        return res.json(workout);
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
};

// @desc    Delete exercise
// @route   DELETE /api/workouts/:workoutId/exercises/:exerciseId
// @access Private

const deleteExercise = async (req, res) => {
    try {
        // find workout that exercise is embedded in
        const workout = await Workout.findOne({
            user: req.user.id,
            _id: req.params.workoutId
        });

        // validate
        if (!workout) {
            return res.status(404).json({ error:'workout not found' });
        }

        // find exercise to delete & delete
        const exercise = workout.exercises.findById(req.params.exerciseId);
        await exercise.remove();
        await workout.save();
        res.json({message: 'exercise deleted', workout});
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addExercise,
    updateExercise,
    deleteExercise
};