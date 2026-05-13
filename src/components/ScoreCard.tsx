'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, RefreshCcw, ChevronRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';

interface ScoreCardProps {
  result: {
    score: number;
    summary: string;
    strengths: string[];
    improvements: string[];
  };
  onReset: () => void;
  onUpgrade: () => void;
}

const itemVariants = {
  initial: { opacity: 0, x: -10 },
  animate: { opacity: 1, x: 0 },
};

export default function ScoreCard({ result, onReset, onUpgrade }: ScoreCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-5xl mx-auto text-left"
    >
      <div className="glass border-border-strong rounded-[40px] p-8 md:p-12 shadow-lg overflow-hidden relative">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 mb-12 relative z-10">
          <div className="relative shrink-0 flex items-center justify-center w-40 h-44">
            {/* Professional Glassmorphism Card */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-[32px] border border-white shadow-md" />
            
            {/* Dynamic Accent Glow */}
            <motion.div 
              animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className={`absolute -inset-4 blur-3xl ${
                result.score >= 8 ? 'bg-blue-500' : result.score >= 6 ? 'bg-amber-500' : 'bg-rose-500'
              }`} 
            />
            
            {/* Score Content */}
            <div className="relative flex flex-col items-center justify-center">
              <div className="flex items-baseline justify-center">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-7xl font-display font-black text-foreground tracking-tight tabular-nums leading-none"
                >
                  {Math.floor(result.score > 10 ? result.score / 10 : result.score)}
                </motion.span>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-3xl font-display font-black text-accent tracking-tight leading-none ml-0.5"
                >
                  .{Math.round(((result.score > 10 ? result.score / 10 : result.score) % 1) * 10)}
                </motion.span>
              </div>
              
              <div className="mt-4 flex flex-col items-center gap-1">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted/60">Impact Score</span>
                <div className={`h-1 w-8 rounded-full ${
                  result.score >= 8 ? 'bg-blue-500' : result.score >= 6 ? 'bg-amber-500' : 'bg-rose-500'
                }`} />
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-[10px] font-black text-accent uppercase tracking-[0.1em]"
            >
              Analysis Complete
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-display font-black text-foreground tracking-tight">Professional Impact Score</h2>
            <p className="text-muted/80 leading-relaxed text-lg font-medium">
              {result.summary}
            </p>
          </div>
        </div>

        <div className="h-px bg-border-strong w-full mb-12" />

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-16 relative z-10">
          {/* Strengths */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-green-50 flex items-center justify-center border border-green-100">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-display font-black text-2xl text-foreground tracking-tight">Key Strengths</h3>
            </div>
            <ul className="space-y-4">
              {result.strengths.map((s, i) => (
                <motion.li 
                  key={i} 
                  variants={itemVariants}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="group text-[16px] text-muted flex items-center gap-4 bg-[#f8fffb] p-5 rounded-3xl border border-green-100/50 hover:border-green-200 transition-all duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-green-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="font-bold">{s}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center border border-amber-100">
                <AlertCircle className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-display font-black text-2xl text-foreground tracking-tight">Strategic Fixes</h3>
            </div>
            <ul className="space-y-4">
              {result.improvements.map((s, i) => (
                <motion.li 
                  key={i} 
                  variants={itemVariants}
                  initial="initial"
                  animate="animate"
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="group text-[16px] text-muted flex items-center gap-4 bg-[#fffcf5] p-5 rounded-3xl border border-amber-100/50 hover:border-amber-200 transition-all duration-300"
                >
                  <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="font-bold">{s}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12"
      >
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onReset}
          className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white hover:bg-gray-50 border border-border-strong text-muted transition-all text-[16px] font-bold shadow-sm"
        >
          <RefreshCcw className="w-5 h-5" />
          Score New Resume
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onUpgrade}
          className="group flex items-center gap-3 px-10 py-4 rounded-2xl bg-accent hover:bg-accent-hover text-white transition-all text-[16px] font-black shadow-xl shadow-accent/20"
        >
          Unlock Pro Report
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
