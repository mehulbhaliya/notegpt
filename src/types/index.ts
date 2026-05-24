export interface User {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  credits: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  source: string | null;
  sourceUrl: string | null;
  tags: string | null;
  aiGenerated: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  source: string | null;
}

export interface Quiz {
  id: string;
  title: string;
  questions: string;
  createdAt: string;
}

export interface Mindmap {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface Chat {
  id: string;
  title: string | null;
  messages: ChatMessage[];
  createdAt: string;
}
