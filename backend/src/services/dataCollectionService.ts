import { supabase } from '../utils/db'; // Correct path

export const logInteraction = async (diaryId: string, role: 'user' | 'assistant', content: string): Promise<void> => {
  if (!diaryId) {
      console.warn('Skipping logInteraction: No diaryId provided');
      return;
  }
  try {
     const { error } = await supabase
       .from('interview_logs')
       .insert([{ diary_id: diaryId, role, content }]);
     
     if (error) {
       console.error('Error logging interaction:', error.message);
     }
  } catch (error) {
     console.error('Unexpected error logging interaction:', error);
  }
};
