const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a group name'],
        trim: true,
        maxlength: [50, 'Group name cannot be more than 50 characters']
    },
    creator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    joinCode: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    UserHighestSreak: mongoose.Schema.Types.ObjectId
}, {timestamps: true}); // Adds createdAt and updatedAt automatically

groupSchema.pre('save', async function(next) {
    if (!this.isNew) {
      return next();
    }
    
    // We'll set join code in the controller when we have the creator's username
    next();
});

module.exports = mongoose.model('Group', groupSchema);