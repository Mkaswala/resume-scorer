'use client';

import React from 'react';
import { Check, Zap, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Aurora from '@/components/Aurora/Aurora';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$0",
      description: "For casual applicants",
      features: ["3 scans per month", "Standard score", "General feedback", "Web preview"],
      button: "Get Started",
      highlighted: false
    },
    {
      name: "Professional",
      price: "$19",
      description: "For active job seekers",
      features: ["Unlimited scans", "Full ATS optimization", "Benchmark analysis", "PDF exports", "Priority support"],
      button: "Get Pro Access",
      highlighted: true
    }
  ];

  return (
    <main className="min-h-screen text-foreground selection:bg-accent-soft relative overflow-hidden">
      {/* Aurora Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Aurora
          colorStops={["#ffffff", "#4e7ecc", "#396eb9"]}
          blend={0.5}
          amplitude={0.6}
          speed={0.2}
        />
        <div className="absolute inset-0 bg-white/70" />
      </div>

      <nav className="p-10 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2.5 text-muted hover:text-foreground transition-all group text-sm font-bold">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-20 text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-6xl font-display font-black tracking-tight mb-6"
        >
          Simple, <span className="text-accent">honest</span> pricing
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted/80 text-xl mb-20 max-w-2xl mx-auto font-medium"
        >
          Investment in your career starts here. No subscriptions, just results.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              whileHover={{ y: -8 }}
              className={`relative p-12 rounded-[40px] border ${plan.highlighted ? 'border-accent/20 glass shadow-lg' : 'border-border-strong bg-white'} text-left transition-all`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-10 px-4 py-1.5 bg-accent text-[11px] font-black text-white rounded-full uppercase tracking-widest shadow-lg shadow-accent/20">
                  RECOMMENDED
                </div>
              )}
              <h3 className="text-2xl font-display font-black mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1.5 mb-6">
                <span className="text-5xl font-display font-black">{plan.price}</span>
                <span className="text-muted/40 text-sm font-bold">/lifetime</span>
              </div>
              <p className="text-muted/80 text-[16px] mb-10 leading-relaxed font-medium">{plan.description}</p>
              
              <ul className="space-y-5 mb-12">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-4 text-[16px] text-muted font-bold">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${plan.highlighted ? 'bg-accent-soft border-accent/10 text-accent' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 ${plan.highlighted ? 'bg-accent text-white hover:bg-accent-hover shadow-xl shadow-accent/20' : 'bg-white text-foreground hover:bg-gray-50 border border-border-strong shadow-sm'}`}
              >
                {plan.button}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-24 flex flex-col items-center gap-6 py-12 border-t border-border"
        >
          <div className="flex items-center gap-3 text-muted/60 text-sm font-bold tracking-tight">
            <ShieldCheck className="w-6 h-6 text-accent/40" />
            Secure payments via Stripe
          </div>
          <div className="flex gap-12 opacity-30 grayscale filter">
            <span className="text-xl font-display font-black tracking-tighter">VISA</span>
            <span className="text-xl font-display font-black tracking-tighter">MASTERCARD</span>
            <span className="text-xl font-display font-black tracking-tighter">AMEX</span>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
