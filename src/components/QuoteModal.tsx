import React, { useState } from 'react';
import { X, Send, CheckCircle2, Phone, MapPin, Sparkles, MessageSquare } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialPrompt = '',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Raniganj, West Bengal');
  const [prompt, setPrompt] = useState(initialPrompt);
  const [submitted, setSubmitted] = useState(false);

  // Sync initialPrompt
  React.useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  if (!isOpen) return null;

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello Pramodya Group Raniganj!\n\n` +
      `I am requesting a rapid survey quote:\n` +
      `• Name: ${name || 'Client'}\n` +
      `• Phone: ${phone || 'N/A'}\n` +
      `• Location: ${location}\n` +
      `• Requirements: ${prompt || 'DGPS / Drone Survey in Raniganj'}\n\n` +
      `Please provide estimated cost & site inspection availability.`
    );
    window.open(`https://wa.me/919475117744?text=${text}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 font-manrope">
      <div className="relative w-full max-w-lg bg-[#0a1424] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Fast-Track Survey Quote
          </div>
          <h3 className="text-2xl font-bold text-white">Instant Consultation</h3>
          <p className="text-xs text-slate-300 mt-1">
            Raniganj Central Office • Call: +91 94751 17744
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Quote Request Sent!</h4>
            <p className="text-xs text-slate-300 mb-6">
              Our chief surveyor will call <strong>{phone}</strong> shortly to discuss site coordinates and pricing.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-cyan-500 text-black font-semibold text-xs uppercase cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1 block">Your Name</label>
              <input
                type="text"
                required
                placeholder="Rajesh Mukherjee / Company Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 94751 17744"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">Site Location</label>
                <input
                  type="text"
                  placeholder="Raniganj / Asansol / Durgapur"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1 block">Survey Requirements</label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your land area, survey type, and desired outputs..."
                className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400 resize-none text-amber-200/90 font-mono text-xs"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request Call Back</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="py-3 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
