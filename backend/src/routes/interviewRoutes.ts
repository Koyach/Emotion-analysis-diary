import { Router } from 'express';
import { InterviewController } from '../controllers/interviewController';

const router = Router();
const interviewController = new InterviewController();

export const setInterviewRoutes = (app: any) => {
    app.use('/api/interviews', router);
    
    router.post('/start', interviewController.startInterview);
    router.post('/chat', interviewController.handleResponse);
    // Removed unimplemented routes to fix build error
    // router.get('/:id', interviewController.getInterviewSession);
    // router.delete('/:id', interviewController.deleteInterviewSession);
};
