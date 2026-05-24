# NoteFlow - AI-Powered Learning Assistant

A full-featured NoteGPT clone built with Next.js 15, TypeScript, Tailwind CSS, and SQLite/Prisma.

## Features

- **YouTube Summarizer** - Extract and summarize YouTube video transcripts
- **AI Notes Generator** - Transform any content into structured study notes
- **AI Flashcards** - Generate flashcards from any content
- **AI Quiz Generator** - Create multiple-choice quizzes automatically
- **AI Mind Maps** - Visualize concepts with hierarchical mind maps
- **Document Upload** - Upload and analyze PDFs and text files
- **AI Chat** - Chat with AI about your content
- **User Accounts** - Register, login, and save all your work
- **Dark/Light Mode** - Choose your preferred theme

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes
- **Database**: SQLite (dev) / PostgreSQL (production) via Prisma ORM
- **AI**: OpenAI API (or any compatible API, including local Ollama)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd noteflow

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# Initialize database
npx prisma db push

# Start development server
npm run dev
```

### Using Free Local AI (No API Key Needed)

1. Install [Ollama](https://ollama.ai)
2. Pull a model: `ollama pull llama3`
3. Edit `.env`:
```
AI_ENDPOINT=http://localhost:11434/v1/chat/completions
AI_MODEL=llama3
```

### Using OpenAI

1. Get an API key from [OpenAI](https://platform.openai.com)
2. Edit `.env`:
```
OPENAI_API_KEY=sk-your-key-here
AI_ENDPOINT=https://api.openai.com/v1/chat/completions
AI_MODEL=gpt-3.5-turbo
```

## Usage

1. Register an account at `/auth/register`
2. You start with 100 free AI credits
3. Use any AI tool - each use costs 1 credit
4. View your history and saved notes in the dashboard

## Project Structure

```
noteflow/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   ├── auth/              # Login/Register pages
│   │   ├── dashboard/         # Dashboard and tools
│   │   ├── features/          # Features page
│   │   ├── pricing/           # Pricing page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── ui/                # UI components
│   │   └── layout/            # Layout components
│   ├── hooks/                 # Custom hooks
│   ├── lib/                   # Utilities
│   ├── stores/                # Zustand stores
│   └── types/                 # TypeScript types
└── ...
```

## Deployment

### Vercel

```bash
npm run build
vercel --prod
```

### Docker

```bash
docker build -t noteflow .
docker run -p 3000:3000 noteflow
```

## License

MIT
