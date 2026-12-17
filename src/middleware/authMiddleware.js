import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';
import User from '../models/user.models.js';

const authorized = async(req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
            token = req.headers.authorization.split(' ')[1];
        }

        if(!token) {
            return res.status(401).json({message: 'Unauthorized token'})
        };

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(decoded.userId);

        if (!user) return res.status(401).json({message: 'Unauthorized users'});

        req.user = user;
        next();
    } catch(e) {
        console.error(e);
        res.status(401).json({ message: 'Unauthorized', error: e.message})
    }
} 

export default authorized;