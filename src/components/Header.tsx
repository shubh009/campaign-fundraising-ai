'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#0F1F38] flex items-center justify-center shadow-md shadow-blue-900/10 border border-blue-900/20 group-hover:scale-105 transition-transform">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#0F1F38] flex items-center gap-1.5">
                Campaign <span className="text-amber-600">Fundraising</span> AI
              </span>
              <span className="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Strategic Intelligence for Campaigns
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600">
            <a href="/#how-it-works" className="hover:text-[#0F1F38] transition-colors">
              How It Works
            </a>
            <a href="/#features" className="hover:text-[#0F1F38] transition-colors">
              Features
            </a>
            <a href="/#examples" className="hover:text-[#0F1F38] transition-colors">
              Example Prompts
            </a>
            <a href="/#safeguards" className="hover:text-[#0F1F38] transition-colors">
              Safeguards
            </a>
          </nav>

          {/* Call to Action */}
          <div className="hidden md:flex items-center">
            <a
              href="/#inquiry-section"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-[#0F1F38] hover:bg-[#1A3158] shadow-md shadow-blue-950/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Started <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <a
            href="/#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            How It Works
          </a>
          <a
            href="/#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            Features
          </a>
          <a
            href="/#examples"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            Example Prompts
          </a>
          <a
            href="/#safeguards"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            Safeguards
          </a>

          <div className="pt-2 border-t border-slate-100">
            <a
              href="/#inquiry-section"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-lg text-sm font-bold text-white bg-[#0F1F38]"
            >
              Get Started <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
