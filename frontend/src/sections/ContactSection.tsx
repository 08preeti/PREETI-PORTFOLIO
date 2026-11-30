'use client';

import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, Terminal, Loader2 } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { SpeechBubble } from '@/components/ui/SpeechBubble';
import { PrimaryButton } from '@/components/ui/Buttons';
import { api } from '@/lib/api';

export const ContactSection: React.FC = () => {
  const { profile } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    company_website: '', // Honeypot field
  });

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Client-side validation
    if (!formData.name.trim()) {
      setErrorMessage('Identity / Name is required.');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email.trim())) {
      setErrorMessage('Please provide a valid transmission endpoint / email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMessage('Message packet must contain at least 10 characters.');
      return;
    }

    try {
      setLoading(true);
      const res = await api.submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || 'General Inquiry',
        message: formData.message.trim(),
        projectType: 'Web Inquiry',
        ...(formData.company_website ? { company_website: formData.company_website } : {}),
      } as any);

      if (res && res.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(res?.message || 'Transmission failed. Console unable to reach receiver.');
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        'Failed to dispatch transmission. Please check your network connection and try again.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative bg-paper-light border-t-3 border-ink">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 06"
          title="Direct Transmission"
          subtitle="Open a frequency for engineering collaborations, technical advisory, or enterprise contracts."
          soundEffect="*BEEP-BOOP*"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Inquiries & Status Panel */}
          <div className="lg:col-span-5 space-y-6">
            <SpeechBubble speaker="PREETI" tailDirection="bottom-left" bg="bg-comic-yellow/30">
              Have an architectural challenge or a high-impact product vision? Send a message directly to my console!
            </SpeechBubble>

            <ComicPanel tag="STATUS: ACTIVE" tagBg="bg-comic-coral text-white">
              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b-2 border-ink">
                  <div className="p-2 bg-comic-yellow border-2 border-ink shadow-comic-sm">
                    <Mail className="w-5 h-5 text-ink" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase text-ink-muted">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${profile.socials.email}`}
                      className="text-xs md:text-sm font-mono font-bold text-ink hover:text-comic-coral transition-colors"
                    >
                      {profile.socials.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pb-3 border-b-2 border-ink">
                  <div className="p-2 bg-comic-violet text-white border-2 border-ink shadow-comic-sm">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase text-ink-muted">
                      Coordinates
                    </div>
                    <div className="text-xs md:text-sm font-mono font-bold text-ink">
                      {profile.location} (UTC+5:30)
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-paper border-2 border-ink text-xs font-mono text-ink-muted">
                  <div className="flex items-center gap-2 font-bold text-ink mb-1">
                    <Terminal className="w-3.5 h-3.5 text-comic-coral" />
                    <span>AUTOMATED TRANSMISSION</span>
                  </div>
                  All transmissions trigger instantaneous console alerts and dispatch a confirmation receipt directly to your inbox.
                </div>
              </div>
            </ComicPanel>
          </div>

          {/* Right Column: Interactive Comic Contact Form */}
          <div className="lg:col-span-7">
            <ComicPanel
              tag="DISPATCH CONSOLE"
              tagBg="bg-comic-yellow"
              soundEffect="*SEND*"
              className="w-full"
            >
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-comic-mint border-3 border-ink shadow-comic flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-ink" />
                  </div>
                  <h3 className="text-2xl font-black font-sans text-ink uppercase">
                    Transmission Dispatched!
                  </h3>
                  <p className="text-xs md:text-sm font-mono text-ink-muted max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-ink">{formData.name}</strong>. Your message packet has been securely saved and dispatched. An automated confirmation receipt has been transmitted to <strong className="text-ink">{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '', company_website: '' });
                      setErrorMessage(null);
                    }}
                    className="mt-4 px-4 py-2 text-xs font-mono font-bold uppercase text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm hover:shadow-comic transition-all"
                  >
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {errorMessage && (
                    <div className="p-3 bg-red-100 border-2 border-red-500 text-red-900 text-xs font-mono flex items-center gap-2 shadow-comic-sm">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Honeypot field (hidden from real users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company_website">Company Website</label>
                    <input
                      id="company_website"
                      type="text"
                      name="company_website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.company_website}
                      onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-ink mb-1.5">
                        Your Identity / Name *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={loading}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Maya Lin"
                        className="w-full px-3.5 py-2.5 text-xs font-mono text-ink bg-paper border-2.5 border-ink focus:outline-none focus:bg-white focus:shadow-comic-sm transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-ink mb-1.5">
                        Transmission Endpoint / Email *
                      </label>
                      <input
                        type="email"
                        required
                        disabled={loading}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="maya@company.com"
                        className="w-full px-3.5 py-2.5 text-xs font-mono text-ink bg-paper border-2.5 border-ink focus:outline-none focus:bg-white focus:shadow-comic-sm transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-ink mb-1.5">
                      Subject / Frequency
                    </label>
                    <input
                      type="text"
                      disabled={loading}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Next.js Enterprise Architecture"
                      className="w-full px-3.5 py-2.5 text-xs font-mono text-ink bg-paper border-2.5 border-ink focus:outline-none focus:bg-white focus:shadow-comic-sm transition-all disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-ink mb-1.5">
                      Message Packet *
                    </label>
                    <textarea
                      required
                      rows={4}
                      disabled={loading}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail your inquiry, project scope, or timeline..."
                      className="w-full px-3.5 py-2.5 text-xs font-mono text-ink bg-paper border-2.5 border-ink focus:outline-none focus:bg-white focus:shadow-comic-sm transition-all resize-none disabled:opacity-60"
                    />
                  </div>

                  <div className="pt-2">
                    <PrimaryButton
                      type="submit"
                      disabled={loading}
                      icon={loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      className="w-full sm:w-auto"
                    >
                      {loading ? 'Transmitting Packet...' : 'Dispatch Transmission'}
                    </PrimaryButton>
                  </div>
                </form>
              )}
            </ComicPanel>
          </div>
        </div>
      </div>
    </section>
  );
};
