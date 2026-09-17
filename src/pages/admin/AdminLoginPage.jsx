import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock, Mail, Eye, EyeOff, ArrowLeft, KeyRound, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { adminLogin } from '../../services/adminApi';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both administrative email and password.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await adminLogin(email.trim(), password);
      if (res.success) {
        setSuccessMsg('Authenticated. Initializing command center...');
        setTimeout(() => {
          navigate('/admin');
        }, 600);
      } else {
        setError(res.message || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to complete authentication. Verify server status and credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = () => {
    setEmail('admin@abdullarauf.dev');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#060608] text-white flex flex-col justify-between p-6 sm:p-10 font-sans selection:bg-[#D4FF00] selection:text-black">
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400">
            SECURE ACCESS PORTAL
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-md w-full mx-auto my-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-8 sm:p-10 backdrop-blur-xl shadow-2xl relative overflow-hidden"
        >
          {/* Subtle accent glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#D4FF00]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Logo & Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-mono font-black text-sm">
              AR
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Abdulla Rauf
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-neutral-800 text-[#D4FF00] border border-neutral-700">
                  ADMIN
                </span>
              </h1>
              <p className="text-xs text-neutral-400">Portfolio Management Command Center</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-black uppercase tracking-tight text-white">
              System Login
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Sign in with administrative privileges to manage blogs, review tech updates, and execute Gemini AI tools.
            </p>
          </div>

          {/* Error / Success Notifications */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-3.5 rounded-lg bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{error}</span>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-3.5 rounded-lg bg-[#D4FF00]/10 border border-[#D4FF00]/40 text-[#D4FF00] text-xs flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@abdullarauf.dev"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••••••"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-10 pr-10 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-lg bg-white text-black hover:bg-[#D4FF00] active:scale-[0.99] font-bold text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Verifying JWT & bcrypt...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" /> Authenticate & Enter
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Fill Button */}
          <div className="mt-6 pt-5 border-t border-neutral-800/80">
            <button
              type="button"
              onClick={handleDemoFill}
              className="w-full py-2 px-3 rounded-lg bg-neutral-800/60 hover:bg-neutral-800 text-neutral-300 hover:text-[#D4FF00] border border-neutral-700/60 text-[11px] font-mono flex items-center justify-center gap-2 transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#D4FF00]" />
              Prefill Admin Email
            </button>
          </div>

          <div className="mt-4 text-center">
            <p className="text-[10px] text-neutral-500 font-mono">
              Protected by JWT authentication & bcrypt password hashing
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs gap-2">
        <p>© 2026 Abdulla Rauf. All administrative access logged.</p>
        <p className="font-mono text-[11px]">Server: Node.js / Express / MongoDB Atlas</p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
