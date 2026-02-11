
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage: string;
  rating?: number;
  category: string;
  year?: string;
  sources?: { title: string; web: { uri: string } }[];
}

export interface SearchResult {
  books: Book[];
}

export interface ReadingSession {
  book: Book;
  content: string;
  isGenerating: boolean;
}
