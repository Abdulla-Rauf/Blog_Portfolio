import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { sendContactMessage } from '../services/api';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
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
        honeypot: formData.honeypot,
      });

      if (response.success) {
        setSuccessMessage(response.message || 'Thanks! Your message has been received.');
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } else {
        setErrorMessage(response.message || 'Unable to submit message. Please try again.');
      }
    } catch (err) {
      const backendMsg = err.response?.data?.message;
      setErrorMessage(
        backendMsg ||
          'Unable to send message right now. Please email abdullaraufputhenpurakkal@gmail.com'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F3EFE6] px-5 sm:px-10 py-14 sm:py-18">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-block px-2.5 py-0.5 bg-[#F6B81D] font-mono text-[10px] font-bold uppercase tracking-wider">
            WORK WITH ME
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            LET&apos;S <span className="font-serif italic font-normal">connect</span> &amp; BUILD.
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6A61] leading-relaxed">
            Available for Senior Flutter, Mobile Architect, IoT, and Gemini AI roles across India &amp; Europe.
          </p>

          <div className="space-y-2.5 font-mono text-xs">
            <a
              href="mailto:abdullaraufputhenpurakkal@gmail.com"
              className="flex items-center gap-3 p-3.5 bg-white border border-[#1D1D1B]/25 hover:border-[#1D1D1B] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#EE4B22] shrink-0" />
              <span className="truncate font-bold flex-1">abdullaraufputhenpurakkal@gmail.com</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>

            <a
              href="tel:+918589019102"
              className="flex items-center gap-3 p-3.5 bg-white border border-[#1D1D1B]/25 hover:border-[#1D1D1B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#1885D8] shrink-0" />
              <span className="font-bold flex-1">+91 85890 19102</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>

            <div className="flex items-center gap-3 p-3.5 bg-white border border-[#1D1D1B]/25">
              <MapPin className="w-4 h-4 text-[#2E9E5B] shrink-0" />
              <span className="font-bold">Kerala, India &bull; EU &amp; India Relocation</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#1D1D1B]/25 p-6 sm:p-8 space-y-5">
          <div className="border-b border-[#1D1D1B]/15 pb-3">
            <h3 className="font-bold text-xl uppercase text-[#1D1D1B]">Send a Note</h3>
          </div>

          {successMessage && (
            <div className="p-4 bg-[#2E9E5B] text-white font-mono text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-4 bg-[#EE4B22] text-white font-mono text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              className="hidden"
              tabIndex="-1"
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase mb-1">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-[#F3EFE6] border border-[#1D1D1B]/30 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1D1D1B] focus:bg-white"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold uppercase mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="w-full bg-[#F3EFE6] border border-[#1D1D1B]/30 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1D1D1B] focus:bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold uppercase mb-1">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Mobile App Project, IoT Integration, or Senior Role"
                className="w-full bg-[#F3EFE6] border border-[#1D1D1B]/30 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1D1D1B] focus:bg-white"
                required
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] font-bold uppercase mb-1">Message *</label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your product requirements or team needs..."
                className="w-full bg-[#F3EFE6] border border-[#1D1D1B]/30 px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1D1D1B] focus:bg-white resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] font-mono font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
