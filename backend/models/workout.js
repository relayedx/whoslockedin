const mongoose = require('mongoose');
const exerciseSchema = require('./exercise.js');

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
    exercises: [exerciseSchema]
}, {timestamps: true});

module.exports = mongoose.model('Workout', workoutSchema);

