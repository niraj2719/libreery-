
import React, { useState, useEffect } from 'react';
import { Book } from './types';
import { searchBooks, getBookReadingExperience } from './services/geminiService';
import Reader from './components/Reader';
import AILibrarian from './components/AILibrarian';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [readingContent, setReadingContent] = useState<string>('');
  const [isReadingLoading, setIsReadingLoading] = useState(false);

  // Initial featured books
  useEffect(() => {
    handleSearch('Classic Masterpieces');
  }, []);

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    setIsLoading(true);
    const results = await searchBooks(query);
    setBooks(results);
    setIsLoading(false);
  };

  const openBook = async (book: Book) => {
    setSelectedBook(book);
    setIsReadingLoading(true);
    setReadingContent(''); // Reset
    const content = await getBookReadingExperience(book);
    setReadingContent(content);
    setIsReadingLoading(false);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Hero */}
      <header className="relative bg-amber-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img 
            src="https://picsum.photos/seed/library/1920/600" 
            alt="background" 
            className="w-full h-full object-cover filter grayscale blur-sm"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-36 text-center">
          <h1 className="serif text-5xl md:text-7xl font-bold mb-6 tracking-tight">Lumina Infinite Library</h1>
          <p className="text-xl md:text-2xl font-light text-amber-100/80 mb-12 max-w-2xl mx-auto">
            Discover any book ever written. Powered by AI, designed for the curious mind.
          </p>

          <div className="max-w-3xl mx-auto relative">
            <div className="flex items-center bg-white rounded-full shadow-2xl p-2 transition-transform focus-within:scale-[1.02]">
              <div className="pl-4 pr-2 text-amber-900/40">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                placeholder="Search by title, author, or genre..." 
                className="flex-1 bg-transparent text-gray-900 py-3 outline-none text-lg placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              />
              <button 
                onClick={() => handleSearch(searchQuery)}
                className="bg-amber-700 text-white px-8 py-3 rounded-full hover:bg-amber-800 transition-colors font-medium"
              >
                Explore
              </button>
            </div>
            
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
              <span className="text-amber-100/60 uppercase tracking-widest text-[10px] w-full mb-1">Popular Stacks</span>
              {['Sci-Fi Classics', 'Modern Philosophy', 'Ancient History', 'Psychology', 'Magical Realism'].map(tag => (
                <button 
                  key={tag}
                  onClick={() => {
                    setSearchQuery(tag);
                    handleSearch(tag);
                  }}
                  className="px-4 py-1.5 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all text-amber-50"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl min-h-[600px] p-8 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="serif text-3xl text-gray-900">
              {isLoading ? 'Scanning the shelves...' : 'Found for You'}
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Infinite Access Active
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[2/3] bg-gray-100 rounded-lg mb-4" />
                  <div className="h-4 bg-gray-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-50 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : books.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {books.map((book) => (
                <div 
                  key={book.id} 
                  className="group cursor-pointer flex flex-col h-full"
                  onClick={() => openBook(book)}
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 mb-4">
                    <img 
                      src={book.coverImage} 
                      alt={book.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <button className="w-full py-2 bg-white text-amber-900 font-bold rounded-lg text-xs uppercase tracking-tighter">
                        Open Library Entry
                      </button>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 leading-tight mb-1 group-hover:text-amber-700 transition-colors">{book.title}</h3>
                  <p className="text-gray-500 text-xs mb-2">{book.author}</p>
                  <div className="mt-auto flex items-center gap-2">
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded uppercase">{book.category}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-amber-50 text-amber-200 rounded-full flex items-center justify-center mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="serif text-2xl font-semibold mb-2">The shelves are quiet...</h3>
              <p className="text-gray-500 max-w-sm">Try searching for a different title or ask our Librarian for a recommendation below.</p>
            </div>
          )}
        </div>
      </main>

      <AILibrarian />

      {selectedBook && (
        <Reader 
          book={selectedBook} 
          content={readingContent} 
          onClose={() => setSelectedBook(null)}
          isLoading={isReadingLoading}
        />
      )}
      
      <footer className="mt-20 border-t border-gray-100 pt-12 text-center text-gray-400 text-sm">
        <p className="serif italic mb-2">"A library is not a luxury but one of the necessities of life."</p>
        <p>&copy; {new Date().getFullYear()} Lumina Infinite Library. AI Grounding by Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
