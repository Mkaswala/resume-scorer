'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Rocket } from 'lucide-react';
import Aurora from '@/components/Aurora/Aurora';
import Navbar from '@/components/Navbar';
import SpotlightCard from '@/components/SpotlightCard/SpotlightCard';
import Stepper, { Step } from '@/components/Stepper/Stepper';
import BorderGlow from '@/components/BorderGlow/BorderGlow';

import LightRays from '@/components/LightRays/LightRays';

export default function Home() {
  return (
    <main className="min-h-screen text-foreground selection:bg-accent-soft selection:text-accent overflow-hidden font-sans relative">
      {/* Aurora Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <LightRays 
          raysColor="#396eb9"
          raysSpeed={0.5}
          lightSpread={0.8}
          rayLength={1.5}
          followMouse={true}
          mouseInfluence={0.05}
          className="opacity-20"
        />
        <Aurora
          colorStops={["#ffffff", "#4e7ecc", "#396eb9"]}
          blend={0.5}
          amplitude={0.6}
          speed={0.2}
        />
        {/* Subtle overlay for better text contrast */}
        <div className="absolute inset-0 bg-white/70" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-40 pb-24 flex flex-col items-center text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent-soft border border-accent/10 text-[11px] font-bold text-black mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <Rocket className="w-3 h-3 text-black" />
          Coming soon — join the waitlist
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-display font-black tracking-tighter leading-[1.1] mb-8 text-black"
        >
          Your Resume Gets 6 Seconds. <br className="hidden md:block" />
          <span className="text-accent">Make Them Count.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl text-muted/60 mb-12 max-w-xl mx-auto leading-relaxed font-medium"
        >
          AI-powered ATS scoring and recruiter feedback in 30 seconds — free
        </motion.p>

        {/* Waitlist Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-md p-1.5 rounded-[28px] glass border-border-strong shadow-lg"
        >
          <form className="flex flex-col sm:flex-row gap-1.5">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-5 py-3.5 rounded-2xl bg-white/50 border border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-medium text-sm text-foreground placeholder:text-muted/30"
              required
            />
            <button 
              type="submit" 
              className="px-6 py-3.5 bg-black text-white font-black rounded-2xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10 active:scale-[0.98] text-sm"
            >
              Join Waitlist
            </button>
          </form>
        </motion.div>
        
        {/* Feature Grid */}
        <div id="features" className="grid md:grid-cols-3 gap-8 mt-48 w-full max-w-6xl relative">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 blur-[120px] -z-10" />
          
          {[
            {
              title: "ATS-Grade Scoring",
              desc: "Get an instant score based on proprietary ATS algorithms used by Fortune 500 companies.",
              icon: <Zap className="w-6 h-6" />
            },
            {
              title: "Keyword Discovery",
              desc: "Identify missing industry keywords and skills that are keeping you from getting interviews.",
              icon: <ShieldCheck className="w-6 h-6" />
            },
            {
              title: "AI Bullet Rewriting",
              desc: "Transform weak bullet points into high-impact, results-driven achievements automatically.",
              icon: <Zap className="w-6 h-6" />
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              <SpotlightCard className="h-full group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -z-10 group-hover:bg-accent/10 transition-colors" />
                <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-8 shadow-lg shadow-accent/20 text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-display font-black mb-4 text-foreground tracking-tight">{feature.title}</h3>
                <p className="text-muted/60 leading-relaxed font-medium text-[14px]">{feature.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* How it Works */}
        <div className="mt-56 w-full max-w-5xl text-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent-soft border border-accent/10 text-[11px] font-black text-accent uppercase tracking-widest mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            The Process
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-display font-black text-foreground mb-16 tracking-tighter leading-[1.1]">Three steps to a <span className="text-accent underline decoration-accent/20 underline-offset-8">perfect</span> resume.</h2>
          
          <Stepper
            initialStep={1}
            backButtonText="Prev Step"
            nextButtonText="Next Step"
          >
            <Step>
              <div className="space-y-6">
                <div className="w-20 h-20 bg-accent/5 rounded-[28px] flex items-center justify-center mx-auto mb-8 border border-[#0f172a] shadow-sm">
                  <ShieldCheck className="w-10 h-10 text-accent" />
                </div>
                <h4 className="text-2xl font-display font-black text-foreground tracking-tight">01. Upload your PDF</h4>
                <p className="text-muted/60 font-medium leading-relaxed text-lg max-w-xl mx-auto">
                  Securely upload your current resume. We support all professional formats and ensure total privacy with enterprise-grade encryption.
                </p>
              </div>
            </Step>
            <Step>
              <div className="space-y-6">
                <div className="w-20 h-20 bg-accent/5 rounded-[28px] flex items-center justify-center mx-auto mb-8 border border-[#0f172a] shadow-sm">
                  <Zap className="w-10 h-10 text-accent" />
                </div>
                <h4 className="text-2xl font-display font-black text-foreground tracking-tight">02. AI Deep Scan</h4>
                <p className="text-muted/60 font-medium leading-relaxed text-lg max-w-xl mx-auto">
                  Our advanced llama-powered models analyze your experience against 50k+ successful job applications in your specific industry.
                </p>
              </div>
            </Step>
            <Step>
              <div className="space-y-6">
                <div className="w-20 h-20 bg-accent/5 rounded-[28px] flex items-center justify-center mx-auto mb-8 border border-[#0f172a] shadow-sm">
                  <Zap className="w-10 h-10 text-accent" />
                </div>
                <h4 className="text-2xl font-display font-black text-foreground tracking-tight">03. Optimize & Apply</h4>
                <p className="text-muted/60 font-medium leading-relaxed text-lg max-w-xl mx-auto">
                  Receive specific, actionable changes to your resume. Use our AI-suggested bullets to apply with 3x more confidence.
                </p>
              </div>
            </Step>
          </Stepper>
        </div>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-60 w-full max-w-3xl mx-auto"
        >
          <BorderGlow
            backgroundColor="rgba(255, 255, 255, 0.6)"
            glowColor="217 91 60"
            borderRadius={40}
            glowRadius={50}
            animated={true}
            colors={['#396eb9', '#6366f1', '#ffffff']}
            className="w-full backdrop-blur-2xl shadow-2xl border border-white/40"
          >
            <div className="p-8 md:p-12 overflow-hidden relative">
              {/* Subtle Mesh Glow */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 blur-[100px] -z-10" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                {/* Text Content */}
                <div className="flex-1 text-center md:text-left space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-black text-accent uppercase tracking-widest mb-2">
                    <Zap className="w-3 h-3 fill-current" />
                    Limited Beta
                  </div>
                  <h2 className="text-2xl md:text-4xl font-display font-black tracking-tighter leading-[1.1] text-black">
                    Stop guessing, <br className="hidden md:block" />
                    start <span className="text-accent italic">winning</span>.
                  </h2>
                  <p className="text-muted/60 text-[15px] font-medium leading-relaxed max-w-xs mx-auto md:mx-0">
                    Join 2,000+ early adopters leveling up their career with AI.
                  </p>
                </div>

                {/* Form Content */}
                <div className="w-full md:w-[320px] shrink-0">
                  <div className="p-1.5 rounded-[24px] bg-white/40 border border-white/60 shadow-xl backdrop-blur-sm">
                    <form className="flex flex-col gap-2">
                      <input 
                        type="email" 
                        placeholder="your@email.com" 
                        className="w-full px-5 py-3.5 rounded-2xl bg-white/90 border border-transparent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10 transition-all font-medium text-[14px] text-black placeholder:text-muted/30"
                        required
                      />
                      <button 
                        type="submit" 
                        className="w-full py-3.5 bg-black text-white font-black rounded-2xl hover:bg-zinc-800 transition-all active:scale-[0.98] text-[14px] shadow-lg shadow-black/10 flex items-center justify-center gap-2"
                      >
                        Join Waitlist
                        <Rocket className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                  <p className="mt-4 text-[11px] text-muted/30 font-bold text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3 h-3" />
                    Private beta access included.
                  </p>
                </div>
              </div>
            </div>
          </BorderGlow>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-24 border-t border-border text-center relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-16 text-left mb-24">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 overflow-hidden">
                <img src="/logo.png" alt="OptiScan AI Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-display font-black tracking-tight text-foreground">OptiScan AI</span>
            </div>
            <p className="text-muted/40 text-[16px] font-medium leading-relaxed max-sm">
              The only AI resume analyzer you'll ever need. Built by career experts, powered by state-of-the-art LLMs.
            </p>
          </div>
          <div>
            <h5 className="font-display font-black text-foreground mb-8 text-[12px] uppercase tracking-[0.2em]">Product</h5>
            <ul className="space-y-5 text-[15px] font-bold text-muted/40">
              <li className="hover:text-accent cursor-pointer transition-colors">Features</li>
              <li className="hover:text-accent cursor-pointer transition-colors">Pricing</li>
              <li className="hover:text-accent cursor-pointer transition-colors">Private Beta</li>
            </ul>
          </div>
          <div>
            <h5 className="font-display font-black text-foreground mb-8 text-[12px] uppercase tracking-[0.2em]">Legal</h5>
            <ul className="space-y-5 text-[15px] font-bold text-muted/40">
              <li className="hover:text-accent cursor-pointer transition-colors">Privacy</li>
              <li className="hover:text-accent cursor-pointer transition-colors">Terms</li>
              <li className="hover:text-accent cursor-pointer transition-colors">Cookies</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 pt-16 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-muted/40 text-[14px] font-bold tracking-tight">
            © 2025 OptiScan AI · Designed for Professionals.
          </p>
          <div className="flex gap-10 text-muted/40 font-bold text-[14px]">
            <span className="hover:text-foreground cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">LinkedIn</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Instagram</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
