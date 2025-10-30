# GitHub Assistant

[![CI](https://github.com/YOUR_USERNAME/YOUR_REPO/workflows/CI/badge.svg)](https://github.com/YOUR_USERNAME/YOUR_REPO/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

AI-powered GitHub Assistant with code review and issue analysis capabilities. Built with React, Express.js, and integrated with LM Studio for local AI processing.

## Features

- 🔐 User authentication with GitHub tokens
- 🔍 AI-powered GitHub issue analysis
- 📝 Intelligent code review for any repository
- 🤖 Local LLM integration via LM Studio
- 🎨 Modern UI with shadcn/ui components

## Project Structure

```
.
├── front-end/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── pages/      # Page components
│   │   └── services/   # API service layer
│   └── package.json
│
├── MCP/                # Express.js backend
│   ├── src/
│   │   ├── server/
│   │   │   ├── config/     # Configuration files
│   │   │   ├── middleware/ # Express middleware
│   │   │   ├── models/     # MongoDB models
│   │   │   ├── routes/     # API routes
│   │   │   └── services/   # Business logic
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB instance
- GitHub Personal Access Token
- LM Studio (for local AI processing)

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd github-assistant
```

### 2. Backend Setup

```bash
cd MCP
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
PORT=3000
LM_STUDIO_URL=http://127.0.0.1:1234
CONNECTION_STRING=mongodb+srv://username:password@cluster.mongodb.net/database-name?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-here
```

### 3. Frontend Setup

```bash
cd ../front-end
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
VITE_API_URL=http://localhost:3000
```

## Running the Application

### Start LM Studio

1. Open LM Studio
2. Load your preferred model
3. Start the local server (default: http://127.0.0.1:1234)

### Start Backend Server

```bash
cd MCP
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Start Frontend

```bash
cd front-end
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Authentication

#### Register User
```http
POST /api/v1/users/register
Content-Type: application/json

{
  "owner": "YOUR_GITHUB_USERNAME",
  "githubToken": "YOUR_GITHUB_TOKEN"
}
```

#### Login
```http
POST /api/v1/users/login
Content-Type: application/json

{
  "owner": "YOUR_GITHUB_USERNAME",
  "githubToken": "YOUR_GITHUB_TOKEN"
}
```

### Protected Endpoints

All protected endpoints require JWT authentication:

```http
Authorization: Bearer <your_jwt_token>
```

#### Analyze Issues
```http
GET /api/github/:repoName/issues
```

#### Review Code File
```http
GET /api/review/:repoName/file?path=PATH_TO_FILE
```

#### Health Check
```http
GET /health
```

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- TanStack Query (React Query)
- React Router
- shadcn/ui
- Tailwind CSS
- Zod (validation)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Octokit (GitHub API)
- Axios
- bcryptjs

## Development

### Frontend Development

```bash
cd front-end
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend Development

```bash
cd MCP
npm run dev      # Start with auto-reload
npm start        # Start production server
```

## Security Notes

- Never commit `.env` files to version control
- Keep your GitHub tokens secure
- Use strong JWT secrets in production
- Rotate credentials regularly
- Use environment-specific configurations

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue in the GitHub repository.
