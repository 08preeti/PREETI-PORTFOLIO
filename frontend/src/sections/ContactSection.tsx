'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle, Loader2, Github, Linkedin, Terminal } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { Reveal } from '@/components/animations/Reveal';
import { api } from '@/lib/api';

export const ContactSection: React.FC = () => {
  const { profile } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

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

    if (!formData.name.trim()) {
      setErrorMessage('Your name is required.');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email.trim())) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMessage('Message must contain at least 10 characters.');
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
        setErrorMessage(res?.message || 'Failed to deliver message. Please try again or email directly.');
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        'Unable to send message right now. Please reach out directly via email.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      icon: Mail,
      title: 'Email Address',
      value: profile.socials.email,
      description: 'Available for collaboration',
      href: `mailto:${profile.socials.email}`,
    },
    {
      icon: Phone,
      title: 'Phone Number',
      value: profile.socials.phone,
      description: 'Direct line (UTC+5:30)',
      href: `tel:${profile.socials.phone}`,
    },
    {
      icon: MapPin,
      title: 'Location',
      value: profile.location,
      description: 'Open to Relocation & Remote',
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="py-24 lg:py-28 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors">
      {/* Drifting Ambient Background Glow Orbs matching Contact.jsx */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            animate={{
              x: [-40, 40, -40],
              y: [-20, 30, -20],
            }}
            transition={{
              repeat: Infinity,
              duration: 12,
            }}
            className="pointer-events-none absolute -top-20 -left-20 h-52 w-52 sm:h-72 sm:w-72 lg:h-80 lg:w-80 rounded-full bg-brand-500/15 blur-[80px] sm:blur-[100px] lg:blur-[120px]"
          />

          <motion.div
            animate={{
              x: [40, -50, 40],
              y: [20, -30, 20],
            }}
            transition={{
              repeat: Infinity,
              duration: 14,
            }}
            className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 sm:h-80 sm:w-80 lg:h-96 lg:w-96 rounded-full bg-indigo-500/15 blur-[80px] sm:blur-[100px] lg:blur-[120px]"
          />
        </>
      )}

      {/* Subtle Floating Pill Badge matching Contact.jsx */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotate: [-6, 6, -6],
                scale: [1, 1.06, 1],
              }
        }
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="hidden lg:block absolute top-16 right-16 bg-brand-50 dark:bg-brand-950/80 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 px-4 py-1.5 rounded-full font-mono font-bold text-xs shadow-soft-sm z-20"
      >
        LET&apos;S BUILD!
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        {/* Centered Heading matching Contact.jsx */}
        <Reveal direction="up" className="mb-14 text-center">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1 }}
            className="text-xs sm:text-sm uppercase tracking-[3px] text-brand-600 dark:text-brand-400 font-mono font-semibold"
          >
            Final Chapter &bull; Get in Touch
          </motion.span>

          <h2 className="mt-3 font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 dark:text-gray-50 tracking-tight leading-tight">
            Let&apos;s Create
            <br />
            Something Amazing
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
            Whether you have an idea, a full-time engineering role, or a creative collaboration, I&apos;d love to hear from you.
          </p>
        </Reveal>

        {/* Main 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Side (col-span-5): ContactInfo animations */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal direction="left">
              <div className="relative overflow-hidden bg-surface-50 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 rounded-3xl p-6 sm:p-7 shadow-soft-sm">
                {/* Wobbling Available Badge matching ContactInfo.jsx */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { rotate: [-6, 6, -6] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute right-4 top-4 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-[11px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400"
                >
                  Available
                </motion.div>

                <div className="mb-5 flex items-center gap-4">
                  {/* 360° Spin Icon matching ContactInfo.jsx */}
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-200 dark:border-brand-800 bg-brand-500 text-white shadow-soft-xs shrink-0"
                  >
                    <Terminal className="w-7 h-7" />
                  </motion.div>

                  <div>
                    <h3 className="font-heading font-bold text-xl text-gray-900 dark:text-gray-100">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono font-semibold text-brand-600 dark:text-brand-400">
                      Full-Stack Software Engineer
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  I architect resilient full-stack platforms using React, Next.js, Node.js, Express, and MongoDB. Reach out via the form or direct channels below.
                </p>

                {/* Social Channels */}
                <div className="mt-5 pt-5 border-t border-gray-200/60 dark:border-gray-800 flex items-center gap-3">
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:text-brand-600 transition-colors shadow-soft-xs"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </motion.a>
                  <motion.a
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -2 }}
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:text-brand-600 transition-colors shadow-soft-xs"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </motion.a>
                </div>
              </div>
            </Reveal>

            {/* Staggered Info Cards with Horizontal Slide Hover matching ContactInfo.jsx */}
            <div className="space-y-4">
              {contactCards.map((item, idx) => {
                const Icon = item.icon;
                const inner = (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ delay: idx * 0.12, duration: 0.45 }}
                    whileHover={prefersReducedMotion ? undefined : { x: 10, scale: 1.03 }}
                    className="flex items-center gap-4 rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-surface-50 dark:bg-gray-900/60 p-4 shadow-soft-xs hover:border-brand-300 dark:hover:border-brand-700 transition-colors cursor-default"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-100 dark:border-brand-900 text-brand-600 dark:text-brand-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
                        {item.title}
                      </p>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                        {item.value}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );

                return item.href ? (
                  <a key={item.title} href={item.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={item.title}>{inner}</div>
                );
              })}
            </div>
          </div>

          {/* Right Side (col-span-7): ContactForm animations */}
          <div className="lg:col-span-7">
            <Reveal direction="right">
              <div className="relative overflow-hidden bg-surface-50 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 rounded-3xl p-6 sm:p-8 shadow-soft-sm">
                {/* Wobbling SEND Pill matching ContactForm.jsx */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          rotate: [-8, 8, -8],
                          scale: [1, 1.08, 1],
                        }
                  }
                  transition={{ repeat: Infinity, duration: 2.2 }}
                  className="hidden sm:block absolute right-5 top-5 rounded-lg border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/60 px-3 py-1 text-[11px] font-mono font-bold uppercase text-brand-600 dark:text-brand-400"
                >
                  Dispatch
                </motion.div>

                <h3 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mb-6">
                  Send a Message
                </h3>

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold font-heading text-gray-900 dark:text-gray-100">
                      Transmission Dispatched!
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-gray-900 dark:text-gray-100">{formData.name}</strong>. Your message has been safely saved and delivered. An automated confirmation has been dispatched to <strong className="text-gray-900 dark:text-gray-100">{formData.email}</strong>.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '', company_website: '' });
                        setErrorMessage(null);
                      }}
                      className="mt-4 px-5 py-2.5 text-xs font-semibold rounded-xl bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-white transition-all shadow-soft-xs"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {errorMessage && (
                      <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 text-red-700 dark:text-red-300 text-xs flex items-center gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Honeypot field */}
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
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                          Your Name *
                        </label>
                        <motion.input
                          whileFocus={prefersReducedMotion ? undefined : { scale: 1.02 }}
                          type="text"
                          required
                          disabled={loading}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Maya Lin"
                          className="w-full px-4 py-3 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all disabled:opacity-60"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                          Email Address *
                        </label>
                        <motion.input
                          whileFocus={prefersReducedMotion ? undefined : { scale: 1.02 }}
                          type="email"
                          required
                          disabled={loading}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="maya@company.com"
                          className="w-full px-4 py-3 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                        Subject
                      </label>
                      <motion.input
                        whileFocus={prefersReducedMotion ? undefined : { scale: 1.02 }}
                        type="text"
                        disabled={loading}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Software Engineering Collaboration"
                        className="w-full px-4 py-3 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                        Message *
                      </label>
                      <motion.textarea
                        whileFocus={prefersReducedMotion ? undefined : { scale: 1.02 }}
                        rows={4}
                        required
                        disabled={loading}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Detail your inquiry, project scope, or opportunity..."
                        className="w-full px-4 py-3 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all resize-none disabled:opacity-60"
                      />
                    </div>

                    {/* Submit Button with Continuous Shine Sweep matching ContactForm.jsx */}
                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : {
                                scale: loading ? 1 : 1.03,
                                y: loading ? 0 : -3,
                              }
                        }
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                        className="relative w-full overflow-hidden rounded-xl bg-brand-500 hover:bg-brand-600 py-3.5 text-sm font-semibold text-white shadow-soft-md transition disabled:cursor-not-allowed disabled:opacity-75 inline-flex items-center justify-center gap-2"
                      >
                        {!loading && !prefersReducedMotion && (
                          <motion.div
                            animate={{ x: ['-120%', '320%'] }}
                            transition={{
                              repeat: Infinity,
                              duration: 2.8,
                              ease: 'linear',
                            }}
                            className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-white/25"
                          />
                        )}
                        {loading ? <Loader2 className="w-4 h-4 animate-spin relative z-10" /> : <Send className="w-4 h-4 relative z-10" />}
                        <span className="relative z-10">{loading ? 'Sending Message...' : 'Send Message'}</span>
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom CTA Banner with Continuous Shine Sweep matching Contact.jsx */}
        <Reveal direction="up" offset={['start 98%', 'start 80%']}>
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 220 }}
            className="relative mt-16 lg:mt-20 overflow-hidden rounded-3xl border border-brand-200/80 dark:border-brand-800/80 bg-gradient-to-br from-brand-50 via-white to-indigo-50/70 dark:from-brand-950/60 dark:via-gray-900 dark:to-indigo-950/40 shadow-soft-md"
          >
            {!prefersReducedMotion && (
              <motion.div
                animate={{ x: ['-120%', '350%'] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: 'linear',
                }}
                className="pointer-events-none absolute inset-y-0 w-36 -skew-x-12 bg-gradient-to-r from-transparent via-brand-500/10 dark:via-white/10 to-transparent"
              />
            )}

            <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 text-center">
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotate: [-4, 4, -4],
                        scale: [1, 1.08, 1],
                      }
                }
                transition={{ repeat: Infinity, duration: 2.2 }}
                className="inline-block mb-4 px-4 py-1.5 bg-white dark:bg-gray-900 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 rounded-full text-xs font-mono font-bold uppercase shadow-soft-xs"
              >
                Mission Ready
              </motion.div>

              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900 dark:text-gray-100">
                The Next Chapter Starts Here
              </h3>

              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Every successful product begins with a conversation. Whether it&apos;s a full-time engineering role, full-stack architecture, or technical collaboration, I&apos;m ready to build.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};
