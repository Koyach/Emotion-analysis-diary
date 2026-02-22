import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export class AiInterviewerService {
    
    public async getResponse(userHistory: { role: string; parts: string }[], newMessage: string): Promise<string> {
        if (!process.env.GEMINI_API_KEY) {
            console.error("GEMINI_API_KEY is missing");
            return "Configuration error: API Key missing. Please check .env file.";
        }
        try {
            const historyFormatted = userHistory.map(msg => ({
                role: (msg.role === "user" ? "user" : "model") as "user" | "model",
                parts: [{ text: msg.parts }]
            }));

            const chat = model.startChat({
                 history: historyFormatted,
            });

            const result = await chat.sendMessage(newMessage);
            const response = await result.response;
            return response.text();
        } catch (error: any) {
            console.error("Error generating AI response:", error);
            return "Sorry, I'm having trouble connecting to my brain right now. Please try again later. (" + error.message + ")";
        }
    }
}
