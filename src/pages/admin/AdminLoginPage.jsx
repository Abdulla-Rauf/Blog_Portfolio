import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, ArrowLeft, ShieldCheck, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';
import { adminLogin } from '../../services/adminApi';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await adminLogin(email.trim(), password);
      if (response.success) {
        setSuccessMsg('Authentication verified. Opening notebook console...');
        setTimeout(() => {
          navigate('/admin');
        }, 500);
      } else {
        setError(response.message || 'Authentication failed.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = () => {
    setEmail('admin@abdullarauf.dev');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#1D1D1B] flex flex-col justify-between">
      <div className="w-full flex-1 flex flex-col bg-[#F3EFE6]">
        {/* 5-Cell Swiss Header matching Public Notebook */}
        <header className="grid grid-cols-2 md:grid-cols-12 border-b border-[#1D1D1B]/20 bg-[#F3EFE6]">
          <div className="md:col-span-3 px-4 sm:px-6 py-4 border-r border-[#1D1D1B]/20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-7 h-7 bg-[#1D1D1B] text-[#F3EFE6] flex items-center justify-center font-mono text-xs font-bold">
                AR
              </div>
              <div className="flex items-baseline gap-0.5">
                <span className="font-display font-bold text-lg tracking-tight text-[#1D1D1B] group-hover:text-[#EE4B22] transition-colors">
                  abdulla
                </span>
                <span className="font-mono text-[10px] font-medium text-[#6E6A61]">.ADMIN</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex md:col-span-3 px-5 py-4 border-r border-[#1D1D1B]/20 flex-col justify-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D1D1B]">
              PUBLIC NOTEBOOK CMS
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
              RESTRICTED ACCESS LEDGER
            </span>
          </div>

          <div className="hidden md:flex md:col-span-2 px-5 py-4 border-r border-[#1D1D1B]/20 flex-col justify-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D1D1B]">
              JWT + MONGODB
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
              GEMINI 2.5 LINKED
            </span>
          </div>

          <div className="hidden md:flex md:col-span-2 px-5 py-4 border-r border-[#1D1D1B]/20 items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
              GATEWAY
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#2E9E5B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E9E5B]" />
              ONLINE
            </span>
          </div>

          <div className="md:col-span-2 px-4 sm:px-6 py-4 flex items-center justify-end">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#1D1D1B] bg-white px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D1D1B] hover:bg-[#1D1D1B] hover:text-[#F3EFE6] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Portfolio
            </Link>
          </div>
        </header>

        {/* Main Split Content */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Notebook Intro + Retro Tech Stickers */}
          <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#1D1D1B]/20 p-6 sm:p-10 lg:p-14 flex flex-col justify-between bg-[#F3EFE6]">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-7">
                <span className="inline-block bg-[#F6B81D] text-[#1D1D1B] font-mono text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1">
                  CMS WORKSPACE
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6A61]">
                  // AUTHENTICATED OPERATOR ENTRY
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#1D1D1B] tracking-[-0.03em] leading-[0.98] uppercase">
                NOTEBOOK <br />
                <span className="font-serif italic font-semibold lowercase tracking-[-0.02em] text-[#1D1D1B]">
                  publishing
                </span>{' '}
                CONSOLE.
              </h1>

              <div className="mt-7 font-serif italic text-base sm:text-lg text-[#1D1D1B] leading-relaxed space-y-1">
                <p>+ drafting technical field notes</p>
                <p>+ curating Flutter, AI &amp; IoT updates</p>
                <p>+ generating briefs with Gemini Studio</p>
              </div>
            </div>

            {/* Retro Sticker Board + Dashed Stamp */}
            <div className="mt-10 pt-8 border-t border-[#1D1D1B]/15">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <motion.div
                  whileHover={{ y: -4, rotate: -2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="bg-[#F27BA5] border border-[#1D1D1B]/20 p-3 flex flex-col justify-between min-h-[96px] cursor-default"
                >
                  <span className="font-display font-bold text-2xl leading-none text-[#1D1D1B]">B</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D1D1B]">
                    BLOG LEDGER
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="bg-[#F6B81D] border border-[#1D1D1B]/20 p-3 flex flex-col justify-between min-h-[96px] cursor-default"
                >
                  <span className="font-display font-bold text-2xl leading-none text-[#1D1D1B]">R</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D1D1B]">
                    TECH RADAR
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4, rotate: -2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="bg-[#EE4B22] border border-[#1D1D1B]/20 p-3 flex flex-col justify-between min-h-[96px] cursor-default"
                >
                  <span className="font-display font-bold text-2xl leading-none text-[#1D1D1B]">G</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1D1D1B]">
                    GEMINI STUDIO
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ y: -4, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="bg-[#1885D8] border border-[#1D1D1B]/20 p-3 flex flex-col justify-between min-h-[96px] cursor-default"
                >
                  <span className="font-display font-bold text-2xl leading-none text-white">S</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    LIVE SYNC
                  </span>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[#EAE3D5] border border-[#1D1D1B]/25">
                  {/* Small Retro Microchip Sticker */}
                  <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0">
                    <rect x="7" y="7" width="22" height="22" fill="#1D1D1B" />
                    <rect x="12" y="12" width="12" height="12" fill="#F6B81D" />
                    <line x1="2" y1="12" x2="7" y2="12" stroke="#1D1D1B" strokeWidth="2" />
                    <line x1="2" y1="18" x2="7" y2="18" stroke="#1D1D1B" strokeWidth="2" />
                    <line x1="2" y1="24" x2="7" y2="24" stroke="#1D1D1B" strokeWidth="2" />
                    <line x1="29" y1="12" x2="34" y2="12" stroke="#1D1D1B" strokeWidth="2" />
                    <line x1="29" y1="18" x2="34" y2="18" stroke="#1D1D1B" strokeWidth="2" />
                    <line x1="29" y1="24" x2="34" y2="24" stroke="#1D1D1B" strokeWidth="2" />
                  </svg>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#1D1D1B] leading-relaxed">
                    FLUTTER • MQTT • GEMINI AI • NODE.JS
                    <br />
                    <span className="text-[#6E6A61]">SECURE TOKEN SESSION GATEWAY</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sign-In Sheet */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 flex items-center justify-center bg-[#EAE3D5]/55">
            <div className="w-full max-w-md bg-white border border-[#1D1D1B]/25 p-6 sm:p-8 relative">
              {/* Tape Strip Accent */}
              <div className="w-20 h-3.5 bg-[#2E9E5B]/60 border border-[#1D1D1B]/20 mx-auto -mt-8 mb-6" />

              <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#1D1D1B]/15">
                <div>
                  <span className="inline-block bg-[#F27BA5] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5 mb-2">
                    OPERATOR SIGN IN
                  </span>
                  <h2 className="font-display font-bold text-2xl text-[#1D1D1B] tracking-tight">
                    Admin Console
                  </h2>
                </div>
                <div className="w-11 h-11 bg-[#F3EFE6] border border-[#1D1D1B]/25 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#1D1D1B]" />
                </div>
              </div>

              {error && (
                <div className="mb-5 p-3.5 bg-[#EE4B22]/10 border border-[#EE4B22] flex items-start gap-2.5 text-xs font-mono text-[#1D1D1B]">
                  <AlertCircle className="w-4 h-4 text-[#EE4B22] shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mb-5 p-3.5 bg-[#2E9E5B]/15 border border-[#2E9E5B] flex items-start gap-2.5 text-xs font-mono text-[#1D1D1B]">
                  <Sparkles className="w-4 h-4 text-[#2E9E5B] shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="admin-email"
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1D1D1B]"
                    >
                      Admin Email
                    </label>
                    <button
                      type="button"
                      onClick={handleDemoFill}
                      className="font-mono text-[10px] uppercase tracking-wider text-[#1885D8] hover:text-[#EE4B22] underline underline-offset-2"
                    >
                      Fill admin email
                    </button>
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#6E6A61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@abdullarauf.dev"
                      className="w-full pl-10 pr-4 py-3 bg-[#F3EFE6]/60 border border-[#1D1D1B]/30 text-sm text-[#1D1D1B] placeholder:text-[#6E6A61] focus:outline-none focus:border-[#1D1D1B] focus:bg-white font-mono transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1D1D1B] mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#6E6A61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full pl-10 pr-11 py-3 bg-[#F3EFE6]/60 border border-[#1D1D1B]/30 text-sm text-[#1D1D1B] placeholder:text-[#6E6A61] focus:outline-none focus:border-[#1D1D1B] focus:bg-white font-mono transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6A61] hover:text-[#1D1D1B] p-1"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-5 bg-[#1D1D1B] hover:bg-[#EE4B22] disabled:opacity-60 text-[#F3EFE6] font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#F3EFE6] border-t-transparent rounded-full animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Enter Notebook Console
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-[#1D1D1B]/15 flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6A61]">
                  PROTECTED BY JWT AUTH
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#1D1D1B] bg-[#DDD6C7] px-2 py-0.5">
                  V4.0 ADMIN
                </span>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Hairline Strip */}
        <footer className="border-t border-[#1D1D1B]/20 px-6 py-3 bg-[#EAE3D5] flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
            COLLECTING, CONNECTING, BUILDING — ABDULLA.DEV
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
            PUBLIC NOTEBOOK ENGINE
          </span>
        </footer>
      </div>
    </div>
  );
}
