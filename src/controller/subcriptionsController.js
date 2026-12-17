import Subscription from "../models/subscriptions.model.js";
import workflowClient from "../config/upstash.js";
import {SERVER_URL} from '../config/env.js'

const subscription = (req, res)=>{};
const subscriptionDetails = async(req, res, next)=>{
    try {
        if(req.user.id !== req.params.id) return res.status(401).json({message: 'Unauthorized: User not found'})
        
        const id = req.params.id;
        const userDetails =  await Subscription.findById({id});

        res.status(200).json({
            message: 'success',
            data:userDetails
        })

    } catch (e) {
        next(e)
    }
};

const createSubscription = async (req, res, next)=>{
    try {
    const createSub = await Subscription.create({
        ...req.body,
        user:req.user._id
    });

    const { workflowRunId } = await workflowClient.trigger({
        url: `${SERVER_URL}/workflow/subscription/reminder`,
        body:{
            subscriptionId: subscription.id,
        },
        headers:{
            'content-type' :'application/json',
        },
        retries: 0
    })

    res.status(201).json({
        status:"success",
        message: "Subscription created successfully",
        data: {createSub, workflowRunId}        
    })
    } catch (e) {
        console.error(e);
        next(e)
    }

};

const getUserSubscriptions = async(req, res, next)=>{
    try {
        if(req.user.id !== req.params.id) return res.status(401).json({message: 'Unauthorized: User not found'})
        
        const id = req.params.id;
        const userSub = await Subscription.find({user: id})

        res.status(200).json({
            status: 'success',
            data:{
                subscriptions: userSub
            }
        })

    } catch (e) {
        console.error(e);
        next(e);
    }
};

const updateSubscription = (req, res)=>{};
const deleteSubscription = (req, res)=>{};
const cancelSubscription = (req, res)=>{}; 
const upcomingSubscription = (req, res)=>{};

export { subscription, updateSubscription, createSubscription, subscriptionDetails, deleteSubscription, upcomingSubscription, cancelSubscription, getUserSubscriptions }