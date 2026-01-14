# EU Grant Finder - Unified JavaScript Application

A full-stack JavaScript application for finding EU grants and tenders, powered by AI query generation.

## 🚀 Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **AI**: DeepSeek API for intelligent query building
- **Deployment**: Vercel or Netlify

## 📦 Project Structure

```
EU_Funding_JS/
├── client/                 # React frontend (Vite)
│   ├── src/
│   ├── public/
│   └── package.json
├── server/                 # Express backend
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   └── utils/             # Helper functions
├── package.json           # Root dependencies
├── vercel.json            # Vercel config
└── netlify.toml           # Netlify config
```

## 🛠️ Local Development

### Prerequisites

- Node.js 18+ installed
- DeepSeek API key

### Setup

1. **Install dependencies**
   ```bash
   npm install
   cd client && npm install
   cd ..
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your DeepSeek API key:
   ```
   DEEPSEEK_API_KEY=your_api_key_here
   PORT=3000
   FRONTEND_URL=http://localhost:5173
   ```

3. **Run development servers**
   ```bash
   npm run dev
   ```
   
   This starts:
   - Express server on `http://localhost:3000`
   - Vite dev server on `http://localhost:5173`

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📤 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Add environment variables**
   In Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add `DEEPSEEK_API_KEY` with your API key

5. **Redeploy**
   ```bash
   vercel --prod
   ```

### Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

4. **Add environment variables**
   In Netlify dashboard:
   - Go to Site Settings → Environment Variables
   - Add `DEEPSEEK_API_KEY` with your API key

## 🔧 Available Scripts

- `npm run dev` - Run both frontend and backend in development mode
- `npm run server:dev` - Run only the Express server
- `npm run client:dev` - Run only the Vite dev server
- `npm run build` - Build the frontend for production
- `npm run preview` - Preview the production build locally
- `npm start` - Run the Express server in production mode

## 🌐 API Endpoints

- `GET /` - Health check
- `POST /api/search` - Search for grants
  ```json
  {
    "organisation": "Tech Startup",
    "country": "Germany",
    "type": "1",
    "status": "OPEN",
    "keywords": "renewable energy",
    "description": "AI solutions for climate",
    "page": 1,
    "pageSize": 12
  }
  ```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DEEPSEEK_API_KEY` | DeepSeek API key for AI query generation | Yes |
| `PORT` | Express server port (default: 3000) | No |
| `FRONTEND_URL` | Frontend URL for CORS (default: localhost:5173) | No |

## 🎯 Features

- ✅ AI-powered grant search using DeepSeek
- ✅ Real-time search with EU Grants & Tenders API
- ✅ Intelligent query building and sanitization
- ✅ Pagination support
- ✅ Status filtering (Open, Forthcoming, Closed)
- ✅ Type filtering (Grants, Tenders, etc.)
- ✅ Responsive UI with React
- ✅ Single-platform deployment (Vercel/Netlify)

## 🔒 Security Notes

- Never commit `.env` file to version control
- Always use environment variables for sensitive data
- API keys should be added in deployment platform settings

## 📄 License

MIT
