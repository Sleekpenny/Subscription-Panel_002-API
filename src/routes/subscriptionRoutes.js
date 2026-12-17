import express from 'express';
import {cancelSubscription, createSubscription, deleteSubscription, getUserSubscriptions, subscription, subscriptionDetails, upcomingSubscription, updateSubscription} from '../controller/subcriptionsController.js';
import authorized from '../middleware/authMiddleware.js'

const router = express.Router();

router.get('/', subscription)
router.get('/:id', authorized, subscriptionDetails)
router.post('/', authorized, createSubscription)
router.get('/user/:id', authorized, getUserSubscriptions)
router.put('/:id', updateSubscription)
router.delete('/:id', deleteSubscription)
router.put('/:id/cancel', cancelSubscription)
router.get('/upcoming-renewals', upcomingSubscription)

export default router; 