'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import InquiryBox from '@/components/InquiryBox';
import StrategyResult from '@/components/StrategyResult';
import TrustPillars from '@/components/TrustPillars';
import HowItWorks from '@/components/HowItWorks';
import LegalDisclaimer from '@/components/LegalDisclaimer';
import Footer from '@/components/Footer';
import { StrategyPlan, GenerateStrategyResponse } from '@/types/campaign';
import { AlertCircle, MessageSquare, RotateCcw } from 'lucide-react';

interface ChatTurn {
  id: string;
  query: string;
  plan: StrategyPlan;
}

export default function Home() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const latestResultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate or retrieve persistent session ID for guest tracking
    let storedSession = localStorage.getItem('cf_session_id');
    if (!storedSession) {
      storedSession = 'cf_' + Math.random().toString(36).substring(2, 15);
      localStorage.setItem('cf_session_id', storedSession);
    }
    setSessionId(storedSession);
  }, []);

  const handleGenerateStrategy = async (query: string, category: string) => {
    setIsLoading(true);
    setApiError(null);

    try {
      const response = await fetch('/api/generate-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          category,
          sessionId,
        }),
      });

      const data: GenerateStrategyResponse = await response.json().catch(() => ({
        success: false,
        error: 'Network response was not valid JSON.',
      }));

      if (!response.ok || !data.success || !data.data) {
        throw new Error(data.error || 'Failed to generate campaign strategy. Please try again.');
      }

      const newTurn: ChatTurn = {
        id: data.data.id || crypto.randomUUID(),
        query,
        plan: data.data,
      };

      setTurns((prev) => [...prev, newTurn]);

      // Smooth scroll to latest result
      setTimeout(() => {
        latestResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      setApiError(err?.message || 'A network error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectFollowUp = (question: string) => {
    handleGenerateStrategy(question, 'general');
  };

  const handleClearChat = () => {
    setTurns([]);
    setApiError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-purple-200 selection:text-[#1A103D]">
      {/* <Header /> */}

      <main className="flex-1">
        <InquiryBox onSubmitQuery={handleGenerateStrategy} isLoading={isLoading} />

        {/* Global Error Alert */}
        {apiError && (
          <div className="max-w-4xl mx-auto px-4 mb-8">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
              <span>{apiError}</span>
            </div>
          </div>
        )}

        {/* Chat / Strategy Results Stream */}
        {turns.length > 0 && (
          <div className="space-y-8">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Strategy Conversation ({turns.length})
              </span>
              <button
                type="button"
                onClick={handleClearChat}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0F1F38] bg-white border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                New Conversation
              </button>
            </div>

            {turns.map((turn, idx) => {
              const isLatest = idx === turns.length - 1;
              return (
                <div key={turn.id} ref={isLatest ? latestResultRef : undefined} className="space-y-4">
                  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex max-w-full items-start gap-2.5 px-4 py-3 rounded-xl bg-[#0F1F38] text-white text-sm font-medium shadow-sm break-words">
                      <MessageSquare className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{turn.query}</span>
                    </div>
                  </div>
                  <StrategyResult plan={turn.plan} onSelectFollowUp={handleSelectFollowUp} />
                </div>
              );
            })}
          </div>
        )}

        {/* <HowItWorks />
        <TrustPillars />
        <LegalDisclaimer /> */}
      </main>

      {/* <Footer /> */}
    </div>
  );
}
