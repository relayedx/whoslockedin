const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    workoutName: {
        type: String,
        required: [true, 'add workout name, Ex: "Back & Bicep"...'],
        trim: true
    },
    exercises: [{
        name: {
            type: String,
            required: [true, 'add exercise name, Ex: "Bicep Curls"...']
        }, 
        weight: {
            type: Number,
            required: [false, 'add current max weight, Ex: "35lbs"...'],
            min: 0,
            max: 1000
        },
        sets: {
            type: Number,
            required: [false, 'add amount of sets, Ex: 3...'],
            min: 0,
            max: 15
        },
        currentReps: {
            type: Number,
            required: [false, 'add current max reps, Ex: 6... '],
            min: 0
        },
        maxReps: {
            type: Number,
            required: [false, 'add goal number of reps, Ex: 8...'],
            min: 0
        }
    }]
}, {timestamps: true});

module.exports = mongoose.model('Workout', workoutSchema);