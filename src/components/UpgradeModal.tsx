'use client';

import React from 'react';
import { X, Check, Zap, Star, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface UpgradeModalProps {
  onClose: () => void;
}

export default function UpgradeModal({ onClose }: UpgradeModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-foreground/10 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white border border-border-strong rounded-[40px] overflow-hidden shadow-lg"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl hover:bg-gray-100 transition-colors z-10"
        >
          <X className="w-5 h-5 text-muted" />
        </button>

        <div className="p-12">
          <motion.div 
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 bg-accent-soft rounded-2xl flex items-center justify-center mb-8"
          >
            <Star className="w-8 h-8 text-accent fill-current" />
          </motion.div>
          
          <h2 className="text-3xl font-display font-black text-foreground mb-3 tracking-tight">Upgrade to OptiScan AI Pro</h2>
          <p className="text-muted/80 mb-10 leading-relaxed text-lg font-medium">Join 10,000+ professionals using AI to optimize their career paths and land interviews faster.</p>

          <div className="space-y-5 mb-12">
            {[
              "Unlimited professional scans",
              "Advanced keyword optimization",
              "Industry benchmark comparisons",
              "Downloadable PDF reports",
              "One-on-one AI career advice"
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex items-center gap-4"
              >
                <div className="shrink-0 w-6 h-6 rounded-full bg-green-50 flex items-center justify-center border border-green-100">
                  <Check className="w-3.5 h-3.5 text-green-600" />
                </div>
                <span className="text-[16px] text-muted font-bold">{feature}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 rounded-2xl bg-accent text-white font-black text-lg hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-xl shadow-accent/20"
            >
              Upgrade Now — $19
            </motion.button>
            <p className="text-center text-xs text-muted/50 flex items-center justify-center gap-2 font-bold tracking-tight">
              <ShieldCheck className="w-4 h-4" />
              Secure one-time payment. Lifetime access.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
