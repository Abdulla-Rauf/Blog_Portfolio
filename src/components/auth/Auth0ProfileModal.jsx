import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, LogIn, UserPlus, LogOut, AlertCircle, User } from 'lucide-react';
import { useAuth0 } from '../../context/Auth0Context';

export const Auth0ProfileModal = () => {
  const {
    isLoading,
    isAuthenticated,
    user,
    error,
    loginWithRedirect,
    signupWithRedirect,
    logout,
    isAuthModalOpen,
    setIsAuthModalOpen,
  } = useAuth0();

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1D1D1B]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            className="bg-[#F3EFE6] border border-[#1D1D1B] w-full max-w-lg overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="bg-[#F6B81D] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-0.5">
                  AUTH0 SPA SDK
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6A61]">
                  {isAuthenticated ? 'AUTHENTICATED' : 'GUEST SESSION'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(false)}
                aria-label="Close Auth0 dialog"
                className="w-8 h-8 rounded-full border border-[#1D1D1B]/30 bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {isLoading ? (
                <div className="py-8 text-center font-mono text-xs uppercase text-[#6E6A61]">
                  Loading Auth0 session...
                </div>
              ) : error ? (
                <div className="space-y-4">
                  <div className="p-4 bg-[#EE4B22]/10 border border-[#EE4B22] flex items-start gap-2.5 font-mono text-xs text-[#1D1D1B]">
                    <AlertCircle className="w-4 h-4 text-[#EE4B22] shrink-0 mt-0.5" />
                    <span className="break-words">{error}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={signupWithRedirect}
                      className="flex-1 py-2.5 px-4 bg-[#F6B81D] hover:bg-[#1D1D1B] hover:text-[#F3EFE6] border border-[#1D1D1B] font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <UserPlus className="w-3.5 h-3.5" /> Signup
                    </button>
                    <button
                      type="button"
                      onClick={loginWithRedirect}
                      className="flex-1 py-2.5 px-4 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <LogIn className="w-3.5 h-3.5" /> Login
                    </button>
                  </div>
                </div>
              ) : isAuthenticated && user ? (
                <div className="space-y-4">
                  <div className="p-4 bg-white border border-[#1D1D1B]/25 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {user.picture ? (
                        <img
                          src={user.picture}
                          alt={user.name || user.email || 'User'}
                          className="w-10 h-10 border border-[#1D1D1B] object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-[#F27BA5] border border-[#1D1D1B] flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-[#1D1D1B]" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase text-[#2E9E5B] font-bold flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Logged in
                        </div>
                        <div className="font-display font-bold text-sm text-[#1D1D1B] truncate">
                          {user.email || user.name || 'Authenticated User'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6E6A61] mb-1.5">
                      User Profile
                    </div>
                    <pre className="p-4 bg-[#1D1D1B] text-[#F3EFE6] font-mono text-[11px] leading-relaxed max-h-60 overflow-auto">
                      {JSON.stringify(user, null, 2)}
                    </pre>
                  </div>

                  <button
                    type="button"
                    onClick={logout}
                    className="w-full py-3 px-4 bg-[#EE4B22] hover:bg-[#1D1D1B] text-white font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="font-mono text-xs text-[#4A4944] leading-relaxed">
                    Sign up or log in with Auth0 Universal Login to inspect your authenticated OIDC profile inside the notebook.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={signupWithRedirect}
                      className="py-3 px-4 bg-[#F6B81D] hover:bg-[#1D1D1B] hover:text-[#F3EFE6] border border-[#1D1D1B] font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" /> Signup
                    </button>
                    <button
                      type="button"
                      onClick={loginWithRedirect}
                      className="py-3 px-4 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <LogIn className="w-4 h-4" /> Login
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Auth0ProfileModal;
