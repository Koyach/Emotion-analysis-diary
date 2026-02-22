import { Request, Response } from 'express';
import { AiInterviewerService } from '../services/aiInterviewerService';
import { logInteraction } from '../services/dataCollectionService';

export class InterviewController {
    private aiInterviewerService: AiInterviewerService;

    constructor() {
        this.aiInterviewerService = new AiInterviewerService();
    }

    public startInterview = async (req: Request, res: Response): Promise<void> => {
        // Start a new session logic could go here
        res.json({ message: "Interview session started. How are you feeling today?" });
    }

    public handleResponse = async (req: Request, res: Response): Promise<void> => {
        try {
            const { message, history, sessionId } = req.body;
            
            if (!message) {
                res.status(400).json({ error: "Message is required" });
                return;
            }

            // Log user message
            if (sessionId) {
                await logInteraction(sessionId, 'user', message);
            }

            const aiResponse = await this.aiInterviewerService.getResponse(history || [], message);
            
            // Log assistant response
            if (sessionId) {
                await logInteraction(sessionId, 'assistant', aiResponse);
            }

            res.json({ response: aiResponse });
        } catch (error) {
            console.error("Error generating AI response:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }
}
