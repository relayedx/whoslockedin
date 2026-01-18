const User = require('../models/user');
const jwt = require('jsonwebtoken');

// generate JWT token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({ error: 'user already exists!' })
        }

        const user = await User.create({
            name,
            email,
            password
        });
    
        if (user) {
            res.status(201).json({
              _id: user._id,
              name: user.name,
              email: user.email,
              token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ error: 'invalid user data' });
        }
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    };
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
    try {
        const {email, password} = req.body;

        // check if email & password are provided
        if (!email || !password) {
            return res.status(400).json({error: 'please provide email and password'});
        }
        
        // find user by email but include password
        const user = await User.findOne({ email }).select('+password');

        if (user && (await user.comparePassword(password))) {
            return res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({error: 'invalid email or password'});
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (user) {
            return res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
                currentStreak: user.currentStreak,
                longestStreak: user.longestStreak,
                gymDays: user.gymDays
            })
        }
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}

module.exports = {
    signup,
    login,
    getMe
};