// src/components/Contact.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, Sparkles, MessageSquare, Check, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

/**
 * ============================================================================
 * EMAIL BACKEND INTEGRATION GUIDE
 * ============================================================================
 * The contact form currently utilizes a native `mailto:` fallback.
 * When the user submits, their default mail client will launch with the recipient,
 * subject, and message pre-populated.
 * 
 * To switch to an API service without writing a backend server:
 * 
 * 1. FORMSPREE:
 *    - Sign up at https://formspree.io and create a new form.
 *    - Replace the form `onSubmit` with a POST fetch to `https://formspree.io/f/{your_form_id}`
 *      with the body `{ name, email, message }`.
 * 
 * 2. EMAILJS:
 *    - Install `@emailjs/browser` (npm install @emailjs/browser).
 *    - Call `emailjs.send(serviceID, templateID, templateParams, publicKey)`.
 * ============================================================================
 */

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prepare mailto URI
    const mailSubject = encodeURIComponent(
      formData.subject || `Portfolio Contact from ${formData.name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoUrl = `mailto:${profile.personal.email}?subject=${mailSubject}&body=${mailBody}`;

    // Trigger user mail client
    window.location.href = mailtoUrl;
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contact" className="py-28 md:py-36 relative bg-[#0a0a0a]">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 06. GET IN TOUCH
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase mb-4 max-w-3xl leading-tight">
            Have an idea? <br />
            <span className="text-orange-500">Let's build something meaningful.</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mb-16">
            Whether you want to discuss a software project, explore collaboration opportunities, or simply say hello, my inbox is open.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Info & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Email Card */}
            <SectionReveal delay={0.1}>
              <a
                href={`mailto:${profile.personal.email}`}
                className="group p-6 rounded-2xl bg-[#141414] border border-white/10 hover:border-orange-500/40 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-gray-400 tracking-wider">
                      Email Directly
                    </span>
                    <p className="text-base sm:text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                      {profile.personal.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-orange-400 transition-colors" />
              </a>
            </SectionReveal>

            {/* GitHub Card */}
            <SectionReveal delay={0.2}>
              <a
                href={profile.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-[#141414] border border-white/10 hover:border-orange-500/40 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-gray-400 tracking-wider">
                      GitHub Profile
                    </span>
                    <p className="text-base sm:text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                      github.com/aayanmadnas-dev
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-orange-400 transition-colors" />
              </a>
            </SectionReveal>

            {/* LinkedIn Card */}
            <SectionReveal delay={0.3}>
              <a
                href={profile.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-[#141414] border border-white/10 hover:border-orange-500/40 transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono text-gray-400 tracking-wider">
                      LinkedIn Network
                    </span>
                    <p className="text-base sm:text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                      linkedin.com/in/aayan-madnas
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-orange-400 transition-colors" />
              </a>
            </SectionReveal>

            {/* Location & Status Pill */}
            <SectionReveal delay={0.4}>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono uppercase text-gray-400">Current Base</p>
                  <p className="text-sm font-semibold text-white mt-1">{profile.personal.location}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Open to Internships</span>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.2}>
              <div className="p-8 sm:p-10 rounded-3xl bg-[#141414] border border-white/10 shadow-2xl relative">
                <div className="flex items-center gap-2 mb-6 text-sm font-mono text-orange-400">
                  <MessageSquare className="w-4 h-4" />
                  <span>Direct Message Form</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                        Your Name <span className="text-orange-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                        Your Email <span className="text-orange-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Collaboration / Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                      Message <span className="text-orange-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Aayan, I came across your portfolio and wanted to reach out regarding..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all shadow-accent-glow hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitted ? (
                      <>
                        <Check className="w-4 h-4 text-white" />
                        <span>Client Prompted! Opening Mail App...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-white" />
                        <span>Send Message (via Mail Client)</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-gray-400 text-center">
                    Submissions open your prefilled email app addressed to {profile.personal.email}.
                  </p>
                </form>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
