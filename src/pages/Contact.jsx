import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Sparkles, CheckCircle2, XCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ─── EmailJS v4 configuration ─────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_hfqjnjb';
const EMAILJS_TEMPLATE_ID = 'template_qk77g9c';
const EMAILJS_PUBLIC_KEY  = 'QZT5ot0_zBg3Ur-DR';
// ─────────────────────────────────────────────────────────────────────────────

const Toast = ({ type, message, onClose }) => (
  <motion.div
    initial={{ opacity: 0, y: 60, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 60, scale: 0.9 }}
    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md text-sm font-medium whitespace-nowrap ${
      type === 'success'
        ? 'bg-green-500/20 border-green-500/40 text-green-300'
        : 'bg-red-500/20 border-red-500/40 text-red-300'
    }`}
  >
    {type === 'success'
      ? <CheckCircle2 size={20} className="flex-shrink-0" />
      : <XCircle size={20} className="flex-shrink-0" />}
    <span>{message}</span>
    <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">✕</button>
  </motion.div>
);

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({ user_name: '', user_email: '', message: '' });

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.user_name || !formData.user_email || !formData.message) return;
    setSending(true);
    try {
      // emailjs v4: pass publicKey as option object, send template params directly
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          user_name:  formData.user_name,
          user_email: formData.user_email,
          message:    formData.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      showToast('success', "🎉 Message sent! I'll get back to you soon.");
      setFormData({ user_name: '', user_email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      showToast('error', 'Failed to send. Please email directly at haranshchauhari@gmail.com');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="w-full py-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-20"
      >
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight font-display drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto rounded-full shadow-[0_0_15px_rgba(0,240,255,0.5)] mb-8" />
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
          Currently open for internship opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
        {/* Info card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="glass-card rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles size={100} />
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-10 relative z-10">Contact Info</h3>

            <div className="space-y-8 relative z-10">
              <a href="mailto:haranshchauhari@gmail.com" className="flex items-center space-x-5 group/link">
                <div className="p-4 rounded-2xl bg-white/5 group-hover/link:bg-brand-500/20 group-hover/link:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300">
                  <Mail size={24} className="text-brand-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Email</span>
                  <span className="font-medium text-gray-300 group-hover/link:text-white transition-colors break-all">haranshchauhari@gmail.com</span>
                </div>
              </a>

              <a href="tel:+916397944776" className="flex items-center space-x-5 group/link">
                <div className="p-4 rounded-2xl bg-white/5 group-hover/link:bg-accent-500/20 group-hover/link:shadow-[0_0_15px_rgba(192,38,211,0.3)] transition-all duration-300">
                  <Phone size={24} className="text-accent-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Phone</span>
                  <span className="font-medium text-gray-300 group-hover/link:text-white transition-colors">+91-6397944776</span>
                </div>
              </a>

              <div className="flex items-center space-x-5">
                <div className="p-4 rounded-2xl bg-white/5">
                  <MapPin size={24} className="text-brand-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Location</span>
                  <span className="font-medium text-gray-300">Phagwara, Punjab, India</span>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-white/5 relative z-10">
              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">Social Profiles</h4>
              <div className="flex space-x-4">
                <a href="https://github.com/haransh8" target="_blank" rel="noopener noreferrer"
                  className="p-3 bg-white/5 text-gray-300 rounded-xl hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:-translate-y-1 transition-all duration-300 border border-white/5">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/haransh-singh-" target="_blank" rel="noopener noreferrer"
                  className="p-3 bg-white/5 text-gray-300 rounded-xl hover:bg-[#0A66C2] hover:text-white hover:shadow-[0_0_20px_rgba(10,102,194,0.5)] hover:-translate-y-1 transition-all duration-300 border border-white/5">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="glass-card rounded-[2rem] p-10 md:p-12 border border-white/5 relative overflow-hidden h-full group">
            <div className="absolute -inset-20 bg-gradient-to-tr from-brand-500/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            <h3 className="text-3xl font-display font-bold text-white mb-10 relative z-10">Send A Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label htmlFor="user_name" className="block text-sm font-bold tracking-wider text-gray-400 uppercase mb-3 ml-1">Full Name</label>
                <input
                  type="text"
                  id="user_name"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-white transition-all hover:bg-white/5 outline-none backdrop-blur-sm shadow-inner"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="user_email" className="block text-sm font-bold tracking-wider text-gray-400 uppercase mb-3 ml-1">Email Address</label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-white transition-all hover:bg-white/5 outline-none backdrop-blur-sm shadow-inner"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold tracking-wider text-gray-400 uppercase mb-3 ml-1">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-6 py-4 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-white transition-all hover:bg-white/5 outline-none backdrop-blur-sm shadow-inner resize-none"
                  placeholder="Hello Haransh, I'd like to discuss..."
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center px-8 py-5 text-lg font-bold rounded-xl text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] mt-6 group/btn disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-3"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast key="toast" type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default Contact;
