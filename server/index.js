import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import grantsRouter from './routes/grants.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration
const corsOptions = {
    origin: [
        'http://localhost:5173',  // Vite default
        'http://localhost:3000',
        process.env.FRONTEND_URL || '*'
    ],
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// API routes
app.use('/api', grantsRouter);

// Health check
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        message: 'EU Grant Finder API is running'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
