import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, MapPin, Mail, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import SectionHeading from '../components/SectionHeading';
import { SITE_CONFIG } from '../constants';

const socials = [
  { icon: FaGithub, href: SITE_CONFIG.github, label: 'GitHub', color: 'hover:text-white' },
  { icon: FaLinkedin, href: SITE_CONFIG.linkedin, label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: SiFiverr, href: SITE_CONFIG.fiverr, label: 'Fiverr', color: 'hover:text-emerald-400' },
  { icon: FaEnvelope, href: `mailto:${SITE_CONFIG.email}`, label: 'Email', color: 'hover:text-indigo-400' },
];

const contactCards = [
  { icon: MapPin, label: 'Location', value: SITE_CONFIG.location },
  { icon: Mail, label: 'Email', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  { icon: Clock, label: 'Availability', value: 'Open for freelance' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'EmailJS is not configured. Add your keys to the .env file.',
      });
      setLoading(false);
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, form, publicKey);
      setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', message: 'Failed to send message. Please try again or email directly.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="container-custom relative">
        <SectionHeading
          tag="Contact"
          title="Let's Work Together"
          subtitle="Have a project in mind? I'd love to hear from you"
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-emerald-400">Available for new projects</span>
            </div>

            {contactCards.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-indigo-500/20 transition-all"
              >
                <div className="p-3 rounded-xl bg-indigo-500/10">
                  <Icon className="text-indigo-400" size={20} />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="font-medium hover:text-indigo-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`p-3 rounded-xl glass text-[var(--text-muted)] ${color} transition-all hover:-translate-y-1`}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            {status.message && (
              <div
                className={`flex items-center gap-2 p-4 rounded-xl text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}
              >
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold hover:shadow-xl hover:shadow-indigo-500/30 transition-all disabled:opacity-60 active:scale-[0.98]"
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
