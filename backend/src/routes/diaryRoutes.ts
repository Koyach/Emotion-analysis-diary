import { Router } from 'express';
import { DiaryController } from '../controllers/diaryController';

const diaryController = new DiaryController();
const router = Router();

export function setDiaryRoutes(app: Router) {
    app.post('/diary', diaryController.createEntry.bind(diaryController));
    app.get('/diary/:userId', diaryController.getEntries.bind(diaryController));
    app.put('/diary/:id', diaryController.updateEntry.bind(diaryController));
    app.delete('/diary/:id', diaryController.deleteEntry.bind(diaryController));
}