
import { GoogleGenAI, Type } from "@google/genai";
import { Book } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const searchBooks = async (query: string): Promise<Book[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for popular and highly-rated books matching the query: "${query}". Provide a list of at least 6 books with title, author, year, category, and a brief 2-sentence description for each.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              author: { type: Type.STRING },
              year: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["title", "author", "category", "description"],
          }
        }
      }
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const booksData = JSON.parse(response.text || "[]");

    return booksData.map((book: any, index: number) => ({
      ...book,
      id: `book-${index}-${Date.now()}`,
      coverImage: `https://picsum.photos/seed/${encodeURIComponent(book.title)}/400/600`,
      sources: groundingChunks.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        web: { uri: chunk.web?.uri || '#' }
      }))
    }));
  } catch (error) {
    console.error("Error searching books:", error);
    return [];
  }
};

export const getBookReadingExperience = async (book: Book): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `I want to read the book "${book.title}" by ${book.author}. Since you are an infinite library assistant, provide a comprehensive "reading experience" for this book. 
      Include:
      1. A detailed narrative summary of the first few chapters (or the core premise if non-fiction).
      2. Key characters and their motivations.
      3. The primary themes and writing style.
      4. A "deep dive" analysis into one significant scene or concept from the book.
      
      Make it feel like a high-quality literary companion or a detailed preview. Use rich, engaging language. Format with Markdown.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    return response.text || "Unable to generate reading content at this time.";
  } catch (error) {
    console.error("Error generating reading content:", error);
    return "Something went wrong while opening the book. Please try again.";
  }
};

export const getLibrarianResponse = async (history: { role: 'user' | 'model', message: string }[]): Promise<string> => {
  try {
    const lastMessage = history[history.length - 1].message;
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: "You are the Lumina Librarian, a warm, knowledgeable, and sophisticated guide to the infinite library. You help users find books, summarize complex ideas, and discuss literature with passion. Always encourage reading and discovery.",
        tools: [{ googleSearch: {} }]
      }
    });

    const response = await chat.sendMessage({ message: lastMessage });
    return response.text || "I'm sorry, I couldn't process that. How else can I help you find your next great read?";
  } catch (error) {
    return "The library is a bit noisy today. Could you repeat that?";
  }
};
