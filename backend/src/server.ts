import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { setDiaryRoutes } from './routes/diaryRoutes';
import { setInterviewRoutes } from './routes/interviewRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

const apiRouter = express.Router();
app.use('/api', apiRouter);

// Mount diary routes on /api (so /diary becomes /api/diary)
setDiaryRoutes(apiRouter);

// Pass app directly to interview routes because it already includes /api prefix internally
// OR pass apiRouter and fix the usage?
// Existing setInterviewRoutes app.use('/api/interviews', router)
// If we pass app, it works.

setInterviewRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

