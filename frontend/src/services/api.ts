import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export interface DiaryEntry {
  id: string;
  user_id: string;
  content: string;
  emotion_score: number;
  created_at: string;
}

export const sendChatMessage = async (message: string, history: ChatMessage[], sessionId: string) => {
  try {
    const url = API_BASE_URL + '/interviews/chat';
    const payload = {
      message: message,
      history: history,
      sessionId: sessionId
    };
    const response = await axios.post(url, payload);
    return response.data.response;
  } catch (error: any) {
    console.error("Error sending message:", error);
    throw new Error(error.response?.data?.message || 'Failed to get response form AI');
  }
};

export const createDiaryEntry = async (entry: any) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/diary`, entry);
    // Assumes backend diary creation handles user_id if integrated with Auth.
    // If not, we might need to send it. For now, assuming mock Auth handles it or backend ignores.
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || error.message);
  }
};

export const getDiaries = async (): Promise<DiaryEntry[]> => {
  try {
    // Hardcoded user ID for testing since auth is mocked
    // Note: Backend endpoint is GET /api/diary/:userId
    const TEST_USER_ID = 'test-user-123'; 
    const response = await axios.get(`${API_BASE_URL}/diary/${TEST_USER_ID}`);
    return response.data;
  } catch (error: any) {
    console.warn("Failed to fetch diary entries (backend might return 404 or error if empty):", error.message);
    return []; 
  }
};

export const loginUser = async (username: string, password: string) => {
    // Mock login for now to unblock UI
    return new Promise((resolve) => setTimeout(() => resolve({ token: 'mock-token', user: { username } }), 500));
};
