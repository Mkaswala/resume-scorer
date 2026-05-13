'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 p-6 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4 glass rounded-[24px] shadow-2xl shadow-black/5 pointer-events-auto ring-1 ring-border-strong bg-white/80 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 overflow-hidden">
            <img src="/logo.png" alt="OptiScan AI Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-2xl font-display font-black tracking-tight text-foreground">
            OptiScan <span className="text-accent">AI</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-1.5 text-sm font-bold text-muted/60 hover:text-accent transition-colors cursor-pointer group">
            Features
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </div>
          <Link href="/pricing" className="text-sm font-bold text-muted/60 hover:text-accent transition-colors">
            Pricing
          </Link>
          <div className="text-sm font-bold text-muted/60 hover:text-accent transition-colors cursor-pointer">
            Resources
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="hidden sm:block text-sm font-bold text-muted/60 hover:text-foreground transition-colors px-4 py-2"
          >
            Sign In
          </Link>
          <Link 
            href="/login" 
            className="px-6 py-2.5 bg-black text-white text-sm font-black rounded-xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
