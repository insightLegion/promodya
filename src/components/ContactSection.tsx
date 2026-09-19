import React, { useState, useRef } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Upload,
  CheckCircle2,
  Building2,
  ShieldCheck,
  MessageSquare,
  Plane,
  Trees,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    surveyType: 'DGPS Topographical Survey',
    area: '',
    message: '',
  });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Pramodya Group Raniganj!\n\n` +
      `My Name: ${formData.name || 'Client'}\n` +
      `Phone: ${formData.phone || 'N/A'}\n` +
      `Project Location: ${formData.location || 'Raniganj / West Bengal'}\n` +
      `Survey Type: ${formData.surveyType}\n` +
      `Area: ${formData.area || 'Not specified'}\n` +
      `Message: ${formData.message || 'I would like to request a survey quotation.'}`
    );
    window.open(`https://wa.me/919475117744?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#050b14] relative border-t border-white/10 font-manrope">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            Raniganj Headquarters
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Connect With Our Chief Survey Engineers
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
            Visit our central Raniganj office or send your land coordinates and project requirements for an immediate feasibility review and quote.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info & Location Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Office Info Card */}
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Pramodya Group</h3>
                  <p className="text-xs text-slate-400">Govt. Certified Survey Contractor (10+ Yrs)</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Head Office:</strong>
                    <span>Raniganj, Paschim Bardhaman, West Bengal 713347, India</span>
                    <span className="block text-xs text-slate-400 mt-1">
                      (Strategic hub serving Asansol, Durgapur, Kolkata & Pan-India)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Direct Helplines:</strong>
                    <a href="tel:+919475117744" className="hover:text-cyan-400 block transition-colors font-bold text-white">
                      +91 94751 17744 (Field Operations & Instant Quotes)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Official Email:</strong>
                    <a href="mailto:support@pramodyagroup.com" className="hover:text-cyan-400 block transition-colors">
                      support@pramodyagroup.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Operating Hours:</strong>
                    <span>Monday – Saturday: 8:00 AM – 7:30 PM</span>
                    <span className="block text-xs text-slate-400">24x7 Emergency Field Mobilization</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <div className="pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp: +91 94751 17744</span>
                </button>
              </div>
            </div>

            {/* Region Coverage Badge */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/30 to-cyan-900/30 border border-cyan-500/30 text-xs text-slate-300">
              <span className="font-bold text-white block text-sm mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Specialized Project Footprint
              </span>
              <p className="text-slate-400 leading-relaxed">
                Raniganj • Asansol • Durgapur • Kolkata • Sikkim Airport • Guwahati Airport • Forest Mapping & Pan-India.
              </p>
            </div>

          </div>

          {/* Right Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
            
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-1">Request a Land Survey Quotation</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Fill out the form below and our chief surveyor will contact you within 2 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Inquiry Submitted Successfully!</h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto mb-6">
                  Thank you, <strong>{formData.name || 'Valued Client'}</strong>. Our Raniganj surveying office has received your request for <em>{formData.surveyType}</em>. We will call you shortly at {formData.phone || 'your phone'}.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-cyan-500 text-black font-semibold text-xs uppercase tracking-wider"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Mukherjee"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94751 17744"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Email Address</label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Project Site Location *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Raniganj / Jamuria / Asansol"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Survey Type</label>
                    <select
                      value={formData.surveyType}
                      onChange={(e) => setFormData({ ...formData, surveyType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    >
                      <option value="DGPS Topographical Survey">DGPS Topographical & Contour</option>
                      <option value="Drone Aerial Mapping">Drone Aerial Mapping & 3D Ortho</option>
                      <option value="Forest Mapping & LiDAR">Forest Mapping & LiDAR Survey</option>
                      <option value="Airport & Runway Survey">Airport & Runway Geodetic Alignment</option>
                      <option value="Cadastral Land Demarcation">Cadastral / BLRO Land Demarcation</option>
                      <option value="Mining Volumetric Survey">Mining & Stockpile Volumetric</option>
                      <option value="Hydrographic & Canal">Hydrographic & Canal Survey</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 mb-1 block">Approx Land Area (Acres)</label>
                    <input
                      type="text"
                      placeholder="e.g. 25 Acres / 5 Bigha"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                {/* File Upload Box */}
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">
                    Attach Land Deed / KML / Site Sketch (Optional)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.kml,.kmz,.dwg,.dxf,image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setUploadedFile(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-white/20 hover:border-cyan-400 rounded-2xl p-4 text-center cursor-pointer transition-colors bg-white/5 hover:bg-white/10"
                  >
                    <Upload className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-200 font-medium">
                      {uploadedFile ? (
                        <span className="text-cyan-300 font-semibold">{uploadedFile.name}</span>
                      ) : (
                        'Click to browse PDF, KML, CAD DWG, or Site Photos'
                      )}
                    </p>
                    <p className="text-[10px] text-slate-400">Up to 25MB supported</p>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-semibold text-slate-300 mb-1 block">
                    Specific Requirements or Timeline
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us any specific survey requirements, contour intervals, or deadlines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-black/40 border border-white/15 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-400 resize-none"
                  />
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Survey Quotation Request</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    className="py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
