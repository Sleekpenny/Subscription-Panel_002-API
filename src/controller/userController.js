import User from '../models/user.models.js';

const getUsers = async(req, res, next) => {
    try {
        const users = await User.find().select('-password');

        if (!users) {
            return res.status(404).json({message: 'Cannot fetch users'})
        }
        
        res.status(200).json({
            status: 'success',
            message:'Users successfully fetched',
            data: users            
        })
    } catch (e) {
        console.error(e);
        next(e);
    }
 }

const getUser = async(req, res, next) =>{ 
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({message: 'User not found'})
        }
        res.status(200).json({
            status: 'success',
            data: user
        })

    } catch (e) {
        console.error(e);
        next(e)
    }
}


const createUser = (req, res) =>{ }
const updateUser = (req, res) =>{ }
const deleteUser = (req, res) =>{ }

export {getUsers, getUser, createUser, updateUser, deleteUser}