import express from 'express';
import sendReminders from '../controller/workflowController.js'

const router = express.Router();

router.post('/subscription/reminder', sendReminders)

export default router;