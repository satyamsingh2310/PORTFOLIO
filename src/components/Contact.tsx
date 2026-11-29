import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  MessageSquare,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  Info
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { contact } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [emailCopied, setEmailCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject.';
    if (!formData.message.trim()) errs.message = 'Please enter your message.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    // Honest mailto fallback
    const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const mailtoBody = encodeURIComponent(
      `Hello Satyam,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Trigger user's mail client
    window.location.href = mailtoUrl;

    setStatusMessage(
      'Opening your email application with the prefilled message. You can also copy your message below.'
    );
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(contact.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  const copyComposedMessage = () => {
    const textToCopy = `From: ${formData.name} (${formData.email})\nSubject: ${formData.subject}\n\n${formData.message}`;
    navigator.clipboard.writeText(textToCopy);
    alert('Message content copied to clipboard! You can paste it into any email client.');
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
          <MessageSquare size={14} />
          <span>Get in Touch</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-text tracking-tight">
          {contact.heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-secondary-text leading-relaxed">
          {contact.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Contact Info & Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Email Direct Card */}
          <div className="p-6 rounded-2xl bg-card-bg border border-border-color">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-accent/10 text-accent border border-accent/20">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="text-sm font-mono text-secondary-text uppercase tracking-wider">
                  Direct Email
                </h3>
                <p className="text-base font-bold text-primary-text break-all">
                  {contact.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyEmailToClipboard}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-bg hover:bg-card-bg border border-border-color text-xs sm:text-sm font-mono text-primary-text transition-colors"
              >
                {emailCopied ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-secondary-text" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="px-4 py-2.5 rounded-xl bg-accent text-[#0B0D10] text-xs sm:text-sm font-semibold hover:bg-accent-hover transition-colors"
                title="Open default email client"
              >
                Email Me
              </a>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="p-6 rounded-2xl bg-card-bg border border-border-color space-y-4">
            <h3 className="text-sm font-mono text-secondary-text uppercase tracking-wider">
              Connected Networks
            </h3>

            {/* GitHub */}
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3.5 rounded-xl bg-secondary-bg hover:bg-card-bg border border-border-color transition-colors"
            >
              <div className="flex items-center gap-3">
                <Github size={20} className="text-primary-text" />
                <div>
                  <p className="text-sm font-semibold text-primary-text">GitHub</p>
                  <p className="text-xs font-mono text-secondary-text">github.com/satyamsingh2310</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-secondary-text group-hover:text-accent transition-colors" />
            </a>

            {/* LinkedIn Placeholder */}
            <a
              href={contact.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3.5 rounded-xl bg-secondary-bg hover:bg-card-bg border border-border-color transition-colors"
            >
              <div className="flex items-center gap-3">
                <Linkedin size={20} className="text-sky-400" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-primary-text">LinkedIn</p>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-secondary-bg border border-border-color text-secondary-text">
                      Placeholder
                    </span>
                  </div>
                  <p className="text-xs font-mono text-secondary-text">linkedin.com/in/satyam-singh</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-secondary-text group-hover:text-accent transition-colors" />
            </a>
          </div>

          {/* Location & College Note */}
          <div className="p-5 rounded-2xl bg-secondary-bg/50 border border-border-color/60 text-xs font-mono text-secondary-text space-y-1">
            <p className="text-primary-text font-bold">Newton School of Technology</p>
            <p>B.Tech in Computer Science &amp; Artificial Intelligence</p>
            <p className="pt-2 text-[11px] text-accent">Active &amp; ready to discuss projects or collaborate.</p>
          </div>
        </div>

        {/* Right: Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-2xl bg-card-bg border border-border-color space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-secondary-text mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Johnson"
                  className={`w-full px-4 py-3 rounded-xl bg-secondary-bg border ${
                    errors.name ? 'border-rose-500' : 'border-border-color'
                  } text-primary-text placeholder-secondary-text/60 text-sm focus:outline-none focus:border-accent transition-colors`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-400 font-mono">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-secondary-text mb-2"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-secondary-bg border ${
                    errors.email ? 'border-rose-500' : 'border-border-color'
                  } text-primary-text placeholder-secondary-text/60 text-sm focus:outline-none focus:border-accent transition-colors`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-400 font-mono">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-secondary-text mb-2"
              >
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Collaboration on HarvestHub / Tech Discussion"
                className={`w-full px-4 py-3 rounded-xl bg-secondary-bg border ${
                  errors.subject ? 'border-rose-500' : 'border-border-color'
                } text-primary-text placeholder-secondary-text/60 text-sm focus:outline-none focus:border-accent transition-colors`}
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-400 font-mono">{errors.subject}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-secondary-text mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write your note, feedback, or project discussion here..."
                className={`w-full px-4 py-3 rounded-xl bg-secondary-bg border ${
                  errors.message ? 'border-rose-500' : 'border-border-color'
                } text-primary-text placeholder-secondary-text/60 text-sm focus:outline-none focus:border-accent transition-colors resize-none`}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-400 font-mono">{errors.message}</p>
              )}
            </div>

            {/* Status message */}
            {statusMessage && (
              <div className="p-4 rounded-xl bg-secondary-bg border border-accent/40 text-xs font-mono text-primary-text space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <Info size={16} />
                  <span>{statusMessage}</span>
                </div>
                <button
                  type="button"
                  onClick={copyComposedMessage}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs text-accent underline hover:text-accent-hover"
                >
                  <Copy size={12} />
                  <span>Copy composed message text</span>
                </button>
              </div>
            )}

            {/* Send Message Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-[#0B0D10] font-semibold text-sm hover:bg-accent-hover transition-all duration-200 shadow-[0_4px_20px_var(--accent-glow)]"
              >
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-secondary-text/80 font-mono">
              Transparent Communication: Launches your native email application with a formatted draft.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
