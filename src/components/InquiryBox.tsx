'use client';

import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface InquiryBoxProps {
  onSubmitQuery: (query: string, category: string) => void;
  isLoading: boolean;
  initialQuery?: string;
}

const EXAMPLE_PROMPTS = [
  {
    title: 'Attract more donors',
    category: 'donor_outreach',
    fullQuery: 'How can our campaign attract first-time and grassroots small-dollar donors?',
  },
  {
    title: 'Plan a fundraising event',
    category: 'event',
    fullQuery: 'How can we organize and plan a small-dollar community fundraising dinner or backyard reception?',
  },
  {
    title: 'Build a 90-day budget',
    category: 'budget',
    fullQuery: 'How do we construct a realistic 90-day campaign finance budget and target milestones?',
  },
  {
    title: 'Boost recurring support',
    category: 'digital',
    fullQuery: 'What digital and email outreach workflows yield the highest recurring donor conversion?',
  },
];

export default function InquiryBox({ onSubmitQuery, isLoading, initialQuery = '' }: InquiryBoxProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [errorMessage, setErrorMessage] = useState('');

  const handlePromptClick = (fullQuery: string, category: string) => {
    setQuery(fullQuery);
    setSelectedCategory(category);
    setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setErrorMessage('Please enter a question about your campaign fundraising plan.');
      return;
    }

    if (trimmed.length < 5) {
      setErrorMessage('Please provide a bit more detail (at least 5 characters).');
      return;
    }

    if (trimmed.length > 800) {
      setErrorMessage('Question is too long (maximum 800 characters).');
      return;
    }

    setErrorMessage('');
    onSubmitQuery(trimmed, selectedCategory);
  };

  return (
    <section id="inquiry-section" className="py-12 sm:py-20 md:py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Centered Editorial Heading */}
      <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-[#1A103D] text-center mb-6 sm:mb-8">
        What is your campaign goal?
      </h1>

      {/* Clean Minimal Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
        <div>
          <textarea
            rows={4}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="e.g. How can we raise our first $10,000 for a local council campaign?"
            disabled={isLoading}
            className="w-full bg-white text-slate-900 placeholder-slate-400 text-base rounded-xl p-4 border border-[#4C1D95]/35 focus:border-[#4C1D95] focus:ring-4 focus:ring-[#4C1D95]/10 focus:outline-none transition-all resize-y shadow-sm disabled:opacity-60"
          />

          <div className="flex items-center justify-between mt-2 px-1 text-xs font-serif text-[#4C1D95]/80">
            <span className={query.length > 750 ? 'text-amber-600 font-semibold' : ''}>
              {query.length} / 800 characters
            </span>
            <span>Private &amp; Compliance-Safe</span>
          </div>
        </div>

        {errorMessage && (
          <p className="text-sm text-red-600 text-center bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {errorMessage}
          </p>
        )}

        {/* Centered Pill CTA */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-10 py-3 rounded-full text-xs font-serif tracking-widest uppercase text-white bg-gradient-to-b from-[#6D28D9] to-[#4C1D95] hover:from-[#7C3AED] hover:to-[#5B21B6] disabled:opacity-45 disabled:cursor-not-allowed shadow-lg shadow-[#4C1D95]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Continue'
            )}
          </button>
        </div>
      </form>

      {/* Subtle Example Prompts (Single Line on md+, wraps cleanly on mobile) */}
      <div id="examples" className="mt-8 flex flex-wrap md:flex-nowrap items-center justify-center gap-2.5">
        {EXAMPLE_PROMPTS.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handlePromptClick(item.fullQuery, item.category)}
            disabled={isLoading}
            className="whitespace-nowrap flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 bg-slate-50 hover:bg-purple-50 hover:text-[#4C1D95] border border-slate-200/80 hover:border-purple-200 transition-colors disabled:opacity-50"
          >
            {item.title}
          </button>
        ))}
      </div>
    </section>
  );
}
