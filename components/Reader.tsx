
import React, { useState } from 'react';
import { Book } from '../types';
import ReactMarkdown from 'react-markdown';

interface ReaderProps {
  book: Book;
  content: string;
  onClose: () => void;
  isLoading: boolean;
}

const Reader: React.FC<ReaderProps> = ({ book, content, onClose, isLoading }) => {
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('lg');
  const [theme, setTheme] = useState<'light' | 'sepia' | 'dark'>('sepia');

  const themeClasses = {
    light: 'bg-white text-gray-900',
    sepia: 'bg-[#f4ecd8] text-[#5b4636]',
    dark: 'bg-[#1a1a1a] text-gray-300'
  };

  const fontSizes = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col ${themeClasses[theme]} transition-colors duration-300`}>
      {/* Top Bar */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-black/10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h2 className="font-bold line-clamp-1">{book.title}</h2>
            <p className="text-xs opacity-70">{book.author}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-black/5 rounded-lg p-1">
            <button 
              onClick={() => setTheme('light')}
              className={`w-8 h-8 rounded ${theme === 'light' ? 'bg-white shadow-sm' : ''} transition-all`}
              title="Light Mode"
            />
            <button 
              onClick={() => setTheme('sepia')}
              className={`w-8 h-8 rounded mx-1 bg-[#f4ecd8] border border-amber-900/10 ${theme === 'sepia' ? 'ring-2 ring-amber-600' : ''} transition-all`}
              title="Sepia Mode"
            />
            <button 
              onClick={() => setTheme('dark')}
              className={`w-8 h-8 rounded bg-[#1a1a1a] border border-white/10 ${theme === 'dark' ? 'ring-2 ring-white/50' : ''} transition-all`}
              title="Dark Mode"
            />
          </div>
          
          <select 
            value={fontSize} 
            onChange={(e) => setFontSize(e.target.value as any)}
            className="bg-black/5 rounded-lg px-2 py-1 text-sm outline-none"
          >
            <option value="sm">Small</option>
            <option value="base">Normal</option>
            <option value="lg">Large</option>
            <option value="xl">Extra Large</option>
          </select>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-2xl mx-auto py-12 px-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
              <p className="animate-pulse">Retrieving book from the infinite stacks...</p>
            </div>
          ) : (
            <div className={`reading-font leading-relaxed ${fontSizes[fontSize]} prose prose-amber max-w-none`}>
              <header className="mb-12 text-center">
                <img 
                  src={book.coverImage} 
                  alt={book.title} 
                  className="w-48 h-72 object-cover mx-auto shadow-2xl rounded-sm mb-6"
                />
                <h1 className="serif text-4xl mb-2">{book.title}</h1>
                <p className="italic text-xl opacity-80">by {book.author}</p>
                <div className="mt-4 flex justify-center gap-2">
                   <span className="px-3 py-1 bg-black/5 rounded-full text-xs font-medium uppercase tracking-wider">{book.category}</span>
                   {book.year && <span className="px-3 py-1 bg-black/5 rounded-full text-xs font-medium">{book.year}</span>}
                </div>
              </header>
              
              <div className="markdown-content">
                <ReactMarkdown>{content}</ReactMarkdown>
              </div>

              <div className="mt-20 pt-12 border-t border-black/10">
                <h3 className="serif text-2xl mb-4">Discovery Resources</h3>
                <p className="text-sm opacity-70 mb-4">Learn more about this title across the web:</p>
                <div className="flex flex-wrap gap-2">
                  {book.sources?.map((source, i) => (
                    <a 
                      key={i}
                      href={source.web.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 hover:bg-black/10 rounded-full text-sm transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {source.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reader;
