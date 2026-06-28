const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({message: 'No token provided'});
    }
    const token = authHeader.split(' ')[1];
    try{
        const payload = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(payload.id).select('-password');
        if(!user) return res.status(401).json({message: 'Invalid token'});
        req.user = user;
        next();
    }catch(err){
        return res.status(401).json({message: 'Invalid token'});
    }
}

function requireAdmin(req, res, next) {
    if(!req.user) return res.status(401).json({message: 'Not authenticated'});
    if(req.user.role !== 'admin') return res.status(403).json({message: 'Admin only'});
    next();
}

module.exports = { authenticate, requireAdmin };
