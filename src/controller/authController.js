import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {JWT_SECRET, JWT_EXPIRE} from '../config/env.js'

import User from '../models/user.models.js';

const signup = async(req, res, next) =>{
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {email, password, name} = req.body

        const existingUser = await User.findOne({email});
        if(existingUser) {
            session.endSession();
            return res.status(409).json({
                message:'Email is already been used' 
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = await User.create([{email, password: hashedPassword, name}], {session});
        const token = jwt.sign({userId: newUser[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRE})
       
        await session.commitTransaction();
        session.endSession();

        res.status(201).json({
            status: 'success',
            message: 'User created successfully',
            data: {
                token, 
                user: newUser[0]
            }
        })

    } catch(e) {
        await session.abortTransaction();
        session.endSession();
        next(e);
    }
}

const signin = async(req, res, next) =>{
 try {
    const {email, password} = req.body;

    const userExist = await User.findOne({email});
    if(!userExist) return res.status(404).json({message: 'User account not found'});

    const verifyPassword = await bcrypt.compare(password, userExist.password);
    if(!verifyPassword) return res.status(401).json({message: 'Password mismatch'});

    const token = jwt.sign({userId: userExist._id}, JWT_SECRET, {expiresIn: JWT_EXPIRE});

    res.status(201).json({
        status:"success",
        message:"Login in successfully",
        data:{
            token,
            user: userExist
        }
    })
 } catch (e) {
    console.error(e)
    next(e);
 }
}

// const updateUserEmail = async(req,res) =>{
//     const { email } = req.body;
//     const userId = req.params.id;

//     res.status(200).json({
//         message:"updated successfully",
//         data:{
//             email,
//             userId
//         }
//     })
// }

export { signin, signup };