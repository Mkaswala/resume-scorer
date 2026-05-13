'use client';

import React from 'react';
import { Mail, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import SafeIcon from '@/components/SafeIcon';
import { createBrowserClient } from '@supabase/auth-helpers-nextjs';
import { motion } from 'framer-motion';
import Aurora from '@/components/Aurora/Aurora';
import Navbar from '@/components/Navbar';

export default function Login() {
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleLogin = async (provider: 'github' | 'google') => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <main className="min-h-screen text-foreground flex flex-col selection:bg-accent-soft relative overflow-hidden">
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

      {/* Navigation */}
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6 pt-40 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl font-display font-black mb-3 tracking-tighter text-black">Sign in to your account</h1>
            <p className="text-muted/60 text-lg font-medium">Welcome back. Enter your details below.</p>
          </div>

          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-4 px-6 rounded-2xl bg-black text-white font-black text-[16px] flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all shadow-xl shadow-black/10"
            >
              <Mail className="w-5 h-5" />
              Continue with Email
            </motion.button>

            <div className="relative py-4 flex items-center gap-4">
              <div className="flex-1 h-px bg-border-strong"></div>
              <span className="text-[11px] text-muted/30 font-black uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-border-strong"></div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleLogin('github')}
              className="w-full py-4 px-6 rounded-2xl glass border-border-strong text-foreground font-bold text-[16px] flex items-center justify-center gap-3 hover:bg-white hover:shadow-lg transition-all"
            >
              <SafeIcon name="Github" className="w-5 h-5" />
              Continue with GitHub
            </motion.button>
          </div>

          <p className="mt-12 text-center text-[15px] text-muted/60 font-medium">
            Don't have an account? <Link href="/pricing" className="text-accent hover:underline font-bold">Join for free</Link>
          </p>
        </motion.div>
      </div>

      <footer className="p-10 border-t border-border text-center relative z-10">
        <Link href="/" className="text-sm text-muted/60 hover:text-foreground transition-colors flex items-center justify-center gap-2 font-bold group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to homepage
        </Link>
      </footer>
    </main>
  );
}
