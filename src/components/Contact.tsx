import { useState } from 'react';
import { 
  Mail, 
  Send, 
  Github, 
  Linkedin, 
  MapPin, 
  FileDown, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Copy, 
  Check, 
  ExternalLink,
  Info
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { personal } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Formspree endpoint from environment variable (supports full URL or form ID)
  const rawEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
  const formspreeEndpoint = rawEndpoint && rawEndpoint.trim() !== ''
    ? rawEndpoint.trim().startsWith('http')
      ? rawEndpoint.trim()
      : `https://formspree.io/f/${rawEndpoint.trim().replace(/^f\//, '')}`
    : undefined;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // If Formspree endpoint is configured, send via POST API
    if (formspreeEndpoint && formspreeEndpoint.trim() !== '') {
      try {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          const resData = await response.json().catch(() => ({}));
          setErrorMessage(
            resData.error || 'Failed to deliver message via Formspree. Please try again or email directly.'
          );
          setSubmitStatus('error');
        }
      } catch {
        setErrorMessage(
          'Network connection error. Please try again or reach out directly via email.'
        );
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // If endpoint is not configured, inform the user clearly
      setIsSubmitting(false);
      setSubmitStatus('error');
      setErrorMessage(
        'Formspree endpoint is not configured yet (VITE_FORMSPREE_ENDPOINT). Please use the direct email action below or configure your form endpoint.'
      );
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const generateMailto = () => {
    const encodedSubject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const encodedBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    return `mailto:${personal.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  return (
    <section id="contact" className="section-padding bg-canvas border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Let's Connect"
          heading="Have an idea? Let's build something meaningful."
          subtext="I am always open to exploring software engineering opportunities, data science projects, and intellectual conversations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ── Left Column (5 cols): Direct Info & Resume ───────────────── */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Quick Contact Card */}
            <div className="card bg-white border border-border p-6 sm:p-8 rounded-2xl shadow-card">
              <h3 className="text-xl font-bold text-ink-900 mb-2">
                Direct Contact
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 leading-relaxed mb-6">
                Feel free to send a direct message, reach out through professional networks, or download my verified resume.
              </p>

              {/* Email item */}
              <div className="p-4 rounded-xl bg-surface border border-border mb-4">
                <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block mb-1">
                  Primary Email
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-semibold text-ink-900 hover:text-accent transition-colors truncate"
                  >
                    {personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-white border border-border text-ink-700 hover:text-accent hover:border-accent transition-colors flex items-center gap-1 text-xs font-medium flex-shrink-0"
                    title="Copy Email"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={14} className="text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location item */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-surface border border-border mb-4 text-xs text-ink-700">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span>
                  Based in <strong className="font-semibold text-ink-900">Indore, India</strong>
                </span>
              </div>

              {/* Social Channels */}
              <div className="space-y-2 mb-6">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-accent hover:bg-surface transition-all duration-200 group text-xs text-ink-900 font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <Github size={16} className="text-ink-700 group-hover:text-accent transition-colors" />
                    <span>github.com/aayanmadnas-dev</span>
                  </div>
                  <ExternalLink size={13} className="text-ink-400 group-hover:text-accent transition-colors" />
                </a>

                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl border border-border hover:border-accent hover:bg-surface transition-all duration-200 group text-xs text-ink-900 font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin size={16} className="text-accent" />
                    <span>linkedin.com/in/aayan-madnas-33a5a636</span>
                  </div>
                  <ExternalLink size={13} className="text-ink-400 group-hover:text-accent transition-colors" />
                </a>
              </div>

              {/* ── Resume Download Highlight Card ──────────────────────── */}
              <div className="p-4 rounded-xl bg-accent-light/60 border border-accent-border">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-accent">
                    Official Resume
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-accent-border text-accent font-semibold">
                    .DOCX
                  </span>
                </div>
                <p className="text-xs text-ink-700 leading-relaxed mb-3">
                  Download my verified resume for complete academic details, engineering projects, and technical skills.
                </p>
                <a
                  href="/resume/Aayan_Madnas_Data_Science_Resume.docx"
                  download="Aayan_Madnas_Data_Science_Resume.docx"
                  className="btn-primary w-full justify-center text-xs py-2.5"
                  title="Download Aayan Madnas Resume (.docx)"
                >
                  <FileDown size={15} />
                  <span>Download Resume (.docx)</span>
                </a>
              </div>
            </div>
          </div>

          {/* ── Right Column (7 cols): Contact Form ──────────────────────── */}
          <div className="lg:col-span-7">
            <div className="card bg-white border border-border p-6 sm:p-8 rounded-2xl shadow-card">
              <h3 className="text-xl font-bold text-ink-900 mb-2">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 leading-relaxed mb-6">
                Fill in the details below. All submissions are processed through secure delivery.
              </p>

              {/* Formspree Configuration Notice (if endpoint is unconfigured) */}
              {!formspreeEndpoint && (
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 mb-6 text-xs text-blue-900 flex items-start gap-2.5">
                  <Info size={16} className="text-accent flex-shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <strong>Service Notice:</strong> The Formspree endpoint (<code>VITE_FORMSPREE_ENDPOINT</code>) is currently pending in your environment. You can submit via your email client or configure the endpoint in <code>.env</code>.
                  </div>
                </div>
              )}

              {/* Success Alert */}
              {submitStatus === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 mb-6 flex items-start gap-3 animate-in fade-in">
                  <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-semibold">Message Delivered Successfully!</strong>
                    <span>Thank you for reaching out. I have received your message and will respond as soon as possible.</span>
                  </div>
                </div>
              )}

              {/* Error Alert */}
              {submitStatus === 'error' && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 mb-6 flex flex-col gap-3 animate-in fade-in">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-semibold">Notice</strong>
                      <span>{errorMessage}</span>
                    </div>
                  </div>

                  {/* 1-click fallback to mailto */}
                  <div>
                    <a
                      href={generateMailto()}
                      className="btn-primary text-xs py-2 px-3.5 inline-flex items-center gap-1.5"
                    >
                      <Mail size={13} />
                      <span>Send via Email Client</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Form Elements */}
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-1.5"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="e.g. Jane Doe"
                      className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-surface/50 text-ink-900 placeholder-ink-300 focus:bg-white focus:outline-none transition-base ${
                        errors.name
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-border focus:border-accent focus:ring-2 focus:ring-accent-light'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-surface/50 text-ink-900 placeholder-ink-300 focus:bg-white focus:outline-none transition-base ${
                        errors.email
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-border focus:border-accent focus:ring-2 focus:ring-accent-light'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-1.5"
                  >
                    Subject <span className="text-accent">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="e.g. Collaboration Inquiry / Project Opportunity"
                    className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-surface/50 text-ink-900 placeholder-ink-300 focus:bg-white focus:outline-none transition-base ${
                      errors.subject
                        ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                        : 'border-border focus:border-accent focus:ring-2 focus:ring-accent-light'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-ink-700 uppercase tracking-wider mb-1.5"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Please write your message here..."
                    className={`w-full px-4 py-2.5 text-sm rounded-xl border bg-surface/50 text-ink-900 placeholder-ink-300 focus:bg-white focus:outline-none transition-base resize-y ${
                      errors.message
                        ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                        : 'border-border focus:border-accent focus:ring-2 focus:ring-accent-light'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Action Row */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full sm:w-auto px-6 py-3 text-sm justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <span className="text-[11px] text-ink-500 text-center sm:text-right">
                    Encrypted transport · Direct delivery
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

