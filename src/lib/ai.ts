const API_KEY = process.env.OPENROUTER_API_KEY || "";
const ENDPOINT =
  process.env.AI_ENDPOINT || "https://openrouter.ai/api/v1/chat/completions";
const MODEL = process.env.AI_MODEL || "google/gemini-2.0-flash-lite-001";

async function aiRequest(messages: { role: string; content: string }[], temperature = 0.3, maxTokens = 2000) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
      "HTTP-Referer": process.env.SITE_URL || "http://localhost:3000",
      "X-Title": "NoteFlow",
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`AI API error: ${error}`);
  }
  const data = await response.json();
  return data.choices[0].message.content;
}

export async function generateSummary(text: string, type: string = "general") {
  const prompts: Record<string, string> = {
    general:
      "Summarize the following content concisively, capturing the key points in a well-structured format. Use bullet points for main ideas and include a brief conclusion.",
    youtube:
      "Summarize this YouTube video transcript. Extract the main topic, key insights, and actionable takeaways. Format with clear sections using markdown.",
    pdf: "Summarize this PDF document. Identify the main topic, key arguments, important data points, and conclusions. Use markdown formatting.",
    notes:
      "Convert the following content into well-organized study notes. Use headings, bullet points, and highlight key terminology. Include a summary section at the end.",
    bullet: "Extract the key points from this content as concise bullet points.",
  };
  return aiRequest([
    { role: "system", content: "You are NoteFlow AI, a helpful learning assistant. Provide clear, structured, accurate responses." },
    { role: "user", content: `${prompts[type] || prompts.general}\n\nContent:\n${text.slice(0, 15000)}` },
  ]);
}

export async function generateFlashcards(text: string) {
  const content = await aiRequest([
    { role: "system", content: "You are a flashcard generator. Create flashcards from the given content. Return ONLY a JSON array of objects with 'question' and 'answer' fields. No other text." },
    { role: "user", content: `Create 10 flashcards from this content:\n\n${text.slice(0, 10000)}` },
  ], 0.3, 2000);
  const cleaned = content.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function generateQuiz(text: string) {
  const content = await aiRequest([
    { role: "system", content: "You are a quiz generator. Create a multiple-choice quiz from the given content. Return ONLY a JSON object with 'title' (string) and 'questions' (array of {question: string, options: string[], correctAnswer: string}). No other text." },
    { role: "user", content: `Create a 5-question quiz from this content:\n\n${text.slice(0, 10000)}` },
  ], 0.3, 2000);
  const cleaned = content.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function generateMindmap(text: string) {
  const content = await aiRequest([
    { role: "system", content: "You are a mind map generator. Create a hierarchical mind map from the given content. Return ONLY a JSON object with 'title' (string) and 'nodes' (array of {id: string, label: string, children: array of same structure}). No other text." },
    { role: "user", content: `Create a mind map from this content:\n\n${text.slice(0, 10000)}` },
  ], 0.3, 2000);
  const cleaned = content.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}

export async function chatCompletion(messages: { role: string; content: string }[]) {
  return aiRequest([
    { role: "system", content: "You are NoteFlow AI, a helpful learning assistant. Help users understand content, answer questions, and create study materials." },
    ...messages,
  ], 0.5, 2000);
}
