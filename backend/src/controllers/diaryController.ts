import { Request, Response } from 'express';
import { supabase } from '../utils/db'; // Correct path to DB client

export class DiaryController {

    // Using arrow functions to avoid binding issues if used directly
    public createEntry = async (req: Request, res: Response): Promise<void> => {
        try {
            const { userId, content } = req.body;
            
            if (!userId || !content) {
                res.status(400).json({ error: 'Missing userId or content' });
                return;
            }

            const { data, error } = await supabase
                .from('diaries')
                .insert([{ user_id: userId, content }])
                .select()
                .single();

            if (error) {
                console.error('Error creating diary entry:', error);
                res.status(500).json({ error: error.message });
                return;
            }

            res.status(201).json(data);
        } catch (error) {
            console.error('Unexpected error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };

    public getEntries = async (req: Request, res: Response): Promise<void> => {
        try {
            const { userId } = req.params;

            if (!userId) {
                res.status(400).json({ error: 'Missing userId parameter' });
                return;
            }

            const { data, error } = await supabase
                .from('diaries')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false });

            if (error) {
                console.error('Error fetching diary entries:', error);
                res.status(500).json({ error: error.message });
                return;
            }

            res.status(200).json(data);
        } catch (error) {
            console.error('Unexpected error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };

    public updateEntry = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const { content } = req.body;

            if (!id || !content) {
                res.status(400).json({ error: 'Missing id or content' });
                return;
            }

            const { data, error } = await supabase
                .from('diaries')
                .update({ content })
                .eq('id', id)
                .select()
                .single();

            if (error) {
                console.error('Error updating diary entry:', error);
                res.status(500).json({ error: error.message });
                return;
            }

            res.status(200).json(data);
        } catch (error) {
            console.error('Unexpected error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };

    public deleteEntry = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;

            if (!id) {
                res.status(400).json({ error: 'Missing id parameter' });
                return;
            }

            const { error } = await supabase
                .from('diaries')
                .delete()
                .eq('id', id);

            if (error) {
                console.error('Error deleting diary entry:', error);
                res.status(500).json({ error: error.message });
                return;
            }

            res.status(204).send();
        } catch (error) {
            console.error('Unexpected error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    };
}
