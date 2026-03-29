const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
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
});

module.exports = exerciseSchema;

/*
{
    _id: "69654bd561e508a24d"
    workoutName: 'Back & Biceps',
    exercises: [{
        name: 'Bicep Curl', 
        weight: 25, 
        sets: 3, 
        currentReps: 5, 
        maxReps: 8 
    }
    ]
}
*/