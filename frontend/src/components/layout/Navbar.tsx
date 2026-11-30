'use client';

import React, { useState, useEffect } from 'react';
import { Layers, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { PrimaryButton } from '@/components/ui/Buttons';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const navItems = [
  { label: 'Origin', href: '#about', chapter: '01' },
  { label: 'Skills', href: '#skills', chapter: '02' },
  { label: 'Case Files', href: '#projects', chapter: '03' },
  { label: 'Story Arc', href: '#experience', chapter: '04' },
  { label: 'Research', href: '#research', chapter: '05' },
  { label: 'Contact', href: '#contact', chapter: '06' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 md:px-6 py-3 transition-all duration-200">
      <div className="max-w-6xl mx-auto">
        <nav
          className={`bg-paper-card border-3 border-ink transition-shadow duration-200 px-4 md:px-6 py-3 flex items-center justify-between ${
            scrolled ? 'shadow-comic-md' : 'shadow-comic'
          }`}
        >
          {/* Brand Logo & Editorial Issue Tag */}
          <a href="#" className="flex items-center gap-3 group select-none">
            <div className="h-9 w-9 bg-comic-yellow border-2 border-ink shadow-comic-sm flex items-center justify-center transition-transform group-hover:-rotate-6">
              <Layers className="h-5 w-5 text-ink" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-black tracking-tight text-ink text-base md:text-lg uppercase">
                  PANELVERSE
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.2 bg-comic-coral text-white text-[9px] font-mono font-bold border border-ink">
                  VOL. 1
                </span>
              </div>
              <span className="text-[10px] text-ink-muted block -mt-1 font-mono tracking-wider">
                Preeti Chikkali
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-xs font-mono font-bold uppercase text-ink hover:text-comic-coral hover:bg-paper rounded transition-colors flex items-center gap-1"
              >
                <span className="text-[9px] text-ink-light opacity-60">{item.chapter}</span>
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2 md:gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-bold uppercase text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm hover:shadow-comic hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-all select-none"
            >
              <Sparkles className="w-3.5 h-3.5 text-ink" />
              <span>Initiate Transmission</span>
            </a>
          </div>

          {/* Mobile Actions: Theme Toggle & Hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-ink bg-paper border-2 border-ink shadow-comic-sm hover:bg-comic-yellow transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-3 top-20 z-50 bg-paper-card border-3 border-ink shadow-comic-lg p-5 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-3">
            <div className="pb-2 border-b-2 border-ink/10 flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-muted">
                Table of Contents
              </span>
              <span className="text-[10px] font-mono text-comic-coral font-bold">
                *INDEX*
              </span>
            </div>

            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 px-3 text-sm font-mono font-bold uppercase text-ink hover:bg-comic-yellow/30 border-b border-ink/10 transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs text-ink-light font-mono">ACT {item.chapter}</span>
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-mono font-bold uppercase text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm"
              >
                Initiate Transmission
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
