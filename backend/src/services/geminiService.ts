import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const getAIResponse = async (userHistory: { role: string; parts: string }[], newMessage: string) => {
  try {
    const chat = model.startChat({
      history: userHistory.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.parts }]
      })),
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    // Provide context to act as an interviewer if it's the start
    let prompt = newMessage;
    if (userHistory.length === 0) {
       prompt = `
You are an empathetic and insightful interviewer for a diary application. 
Your goal is to help the user articulate their thoughts and feelings deeply.
When the user shares something, do not just acknowledge it. 
Instead, ask open-ended questions like "How did that make you feel?", "Why do you think you reacted that way?", or "What does this mean to you?".
Focus on extracting emotional keywords and the "why" behind their actions.
Keep your tone warm, supportive, but professional.
Avoid being repetitive.

User: ${newMessage}
`;
    }

    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};
