import serverless from 'serverless-http';
import app from '../../server/index.js';

// Wrap Express app for Netlify Functions
export const handler = serverless(app);
