const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');
const crypto = require('crypto');
const { requireAdmin } = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// Register
router.post('/register', async (req, res) => {
    try{
        const { username, email, password } = req.body;
        if(!username || !email || !password) return res.status(400).json({message: 'Missing fields'});
        const existing = await User.findOne({ $or: [{email},{username}] });
        if(existing) return res.status(400).json({message: 'User already exists'});
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        const user = new User({ username, email, password: hash });
        await user.save();
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

// Login
router.post('/login', async (req, res) => {
    try{
        const { email, password } = req.body;
        if(!email || !password) return res.status(400).json({message: 'Missing fields'});
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({message: 'Invalid credentials'});
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message: 'Invalid credentials'});
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
    }catch(err){
        res.status(500).json({message: err.message});
    }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
    res.json({ user: req.user });
});

// Forgot password - generate reset token (in production send email)
router.post('/forgot', async (req, res) => {
    try{
        const { email } = req.body;
        if(!email) return res.status(400).json({message: 'Email required'});
        const user = await User.findOne({ email });
        if(!user) return res.status(400).json({message: 'No user with that email'});
        const token = crypto.randomBytes(20).toString('hex');
        user.resetToken = token;
        user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
        await user.save();
        // Normally you'd email the token link; for now return token to client for demo
        res.json({ message: 'Reset token generated', resetToken: token });
    }catch(err){ res.status(500).json({message: err.message}); }
});

// Reset password using token
router.post('/reset', async (req, res) => {
    try{
        const { token, password } = req.body;
        if(!token || !password) return res.status(400).json({message: 'Missing token or password'});
        const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: Date.now() } });
        if(!user) return res.status(400).json({message: 'Invalid or expired token'});
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        user.resetToken = undefined;
        user.resetTokenExpiry = undefined;
        await user.save();
        res.json({ message: 'Password reset successful' });
    }catch(err){ res.status(500).json({message: err.message}); }
});

// Change password for authenticated user
router.put('/change-password', authenticate, async (req, res) => {
    try{
        const { currentPassword, newPassword } = req.body;
        if(!currentPassword || !newPassword) return res.status(400).json({message: 'Missing fields'});
        const user = await User.findById(req.user._id);
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if(!isMatch) return res.status(400).json({message: 'Current password incorrect'});
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.json({ message: 'Password changed' });
    }catch(err){ res.status(500).json({message: err.message}); }
});

// Admin change password for any user
router.put('/admin/change-password/:id', authenticate, requireAdmin, async (req, res) => {
    try{
        const { newPassword } = req.body;
        if(!newPassword) return res.status(400).json({message: 'Missing newPassword'});
        const user = await User.findById(req.params.id);
        if(!user) return res.status(404).json({message: 'User not found'});
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.json({ message: 'User password updated' });
    }catch(err){ res.status(500).json({message: err.message}); }
});

module.exports = router;
