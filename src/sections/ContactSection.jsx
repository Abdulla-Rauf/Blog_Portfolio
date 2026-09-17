import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { sendContactMessage } from '../services/api';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // Spam bot trap
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    // Client-side validation
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage('Please provide your name (minimum 2 characters).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 2) {
      setErrorMessage('Please provide a subject line (minimum 2 characters).');
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 5) {
      setErrorMessage('Please write a message (minimum 5 characters).');
      return;
    }

    setLoading(true);

    try {
      const response = await sendContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        honeypot: formData.honeypot, // if bot filled this, server blocks silently
      });

      if (response.success) {
        setSuccessMessage(response.message || 'Thanks! Your message has been received.');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          honeypot: '',
        });
      } else {
        setErrorMessage(response.message || 'Unable to submit message. Please try again.');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      const backendMsg = err.response?.data?.message;
      setErrorMessage(
        backendMsg ||
        'Unable to send message directly right now. Please reach out via abdullaraufputhenpurakkal@gmail.com'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#060608] text-white relative overflow-hidden border-t border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#D4FF00]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-48 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#D4FF00] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse" />
            <span>SECTION 09 / CONTACT</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-[76px] font-black uppercase tracking-tight text-white leading-tight font-display">
            LET'S BUILD.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl font-sans">
            Have a product idea, technical challenge, or opportunity? Let's talk.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Information & Social Profiles */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 backdrop-blur-sm space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                  Direct Communication
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-white mt-1">
                  Contact Information
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-mono">
                {/* Email with Mailto fallback */}
                <a
                  href="mailto:abdullaraufputhenpurakkal@gmail.com"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-neutral-950/80 border border-neutral-800/80 text-neutral-300 hover:text-white hover:border-[#D4FF00]/50 transition-all group"
                  title="Direct mailto link fallback"
                >
                  <div className="p-2 rounded-lg bg-neutral-900 text-[#D4FF00] group-hover:bg-[#D4FF00] group-hover:text-black transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Email (Direct Mailto)</div>
                    <div className="text-xs sm:text-sm text-neutral-200 group-hover:text-[#D4FF00] truncate transition-colors">
                      abdullaraufputhenpurakkal@gmail.com
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#D4FF00] shrink-0 transition-colors" />
                </a>

                {/* Phone */}
                <a
                  href="tel:+918589019102"
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-neutral-950/80 border border-neutral-800/80 text-neutral-300 hover:text-white hover:border-[#D4FF00]/50 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-neutral-900 text-[#D4FF00] group-hover:bg-[#D4FF00] group-hover:text-black transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Phone / WhatsApp</div>
                    <div className="text-xs sm:text-sm text-neutral-200 group-hover:text-[#D4FF00] transition-colors">
                      +91 85890 19102
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#D4FF00] shrink-0 transition-colors" />
                </a>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-neutral-950/80 border border-neutral-800/80 text-neutral-300">
                  <div className="p-2 rounded-lg bg-neutral-900 text-[#D4FF00] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-neutral-500 uppercase tracking-widest">Location</div>
                    <div className="text-xs sm:text-sm text-neutral-200">
                      Kerala, India
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Links / Social Icons */}
              <div className="pt-6 border-t border-neutral-800/80">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block mb-3">
                  Professional Links
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* GitHub */}
                  <a
                    href="https://github.com/Rauf77"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800/80 hover:border-white/40 text-neutral-300 hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* GitHub Icon */}
                      <svg
                        className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors shrink-0"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span className="font-mono text-xs truncate">github.com/Rauf77</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#D4FF00] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://linkedin.com/in/abdullarauf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800/80 hover:border-white/40 text-neutral-300 hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* LinkedIn Icon */}
                      <svg
                        className="w-5 h-5 text-[#0A66C2] group-hover:brightness-110 transition-all shrink-0"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                      <span className="font-mono text-xs truncate">linkedin.com/in/abdullarauf</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-[#D4FF00] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Fallback Notice */}
            <div className="p-4 rounded-xl bg-neutral-900/30 border border-neutral-800/60 text-xs text-neutral-400 font-mono">
              <span className="text-[#D4FF00]">● Fallback:</span> Prefer composing in your native email client? Click the direct{' '}
              <a
                href="mailto:abdullaraufputhenpurakkal@gmail.com"
                className="underline text-white hover:text-[#D4FF00]"
              >
                mailto link
              </a>{' '}
              anytime.
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-neutral-900/50 border border-neutral-800/80 backdrop-blur-sm relative">
              <div className="mb-6">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4FF00]">
                  Direct Message
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mt-1">
                  Start a Conversation
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Inquiries are saved directly to MongoDB Atlas and logged for priority review.
                </p>
              </div>

              {/* Success Banner */}
              <AnimatePresence>
                {successMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-6 rounded-xl bg-[#D4FF00]/10 border border-[#D4FF00]/40 text-[#D4FF00] space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-[#D4FF00]" />
                      <div className="font-bold text-sm uppercase tracking-wide">
                        {successMessage}
                      </div>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Thank you for reaching out. Abdulla Rauf will review your message and get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage(null)}
                      className="text-xs font-mono underline text-white hover:text-[#D4FF00] transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Banner */}
              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-red-950/50 border border-red-800/60 text-red-200 text-xs flex items-start gap-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                    <div className="flex-1">
                      <span className="font-semibold block mb-0.5">Submission Notice</span>
                      <span>{errorMessage}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field (hidden from real users, traps bots) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex="-1"
                  autoComplete="off"
                />

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Mobile App Project, IoT Integration, or Senior Role"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your product requirements, team needs, or architectural challenge..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] transition-colors resize-none leading-relaxed"
                    required
                  />
                </div>

                {/* Button: SEND MESSAGE */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-white text-black hover:bg-[#D4FF00] active:scale-[0.99] font-black text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-xl disabled:opacity-50 mt-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-black" />
                      <span>TRANSMITTING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>

              {/* Privacy / Security Assurance */}
              <div className="mt-4 pt-4 border-t border-neutral-800/80 text-[11px] text-neutral-500 font-mono flex items-center justify-between">
                <span>Protected by rate limiting & bot mitigation</span>
                <span>No private credentials exposed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
