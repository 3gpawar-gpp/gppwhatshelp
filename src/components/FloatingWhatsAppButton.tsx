import React, { useState } from 'react';
import { MessageCircle, X, Phone, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language } from '../types';

interface FloatingWhatsAppButtonProps {
  lang: Language;
  onOpenInquiry: () => void;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({ lang, onOpenInquiry }) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickOptions = [
    {
      label: lang === 'hi' ? '1. GeM रजिस्ट्रेशन & प्रोफाइल' : '1. GeM Registration & Profile',
      msg: lang === 'hi' ? 'नमस्ते! मुझे GeM नया सेलर रजिस्ट्रेशन करवाना है।' : 'Hi! I want new GeM Seller Registration.'
    },
    {
      label: lang === 'hi' ? '2. GeM टेंडर बिडिंग / BOQ' : '2. GeM Tender Bidding / BOQ',
      msg: lang === 'hi' ? 'नमस्ते! मुझे GeM टेंडर बिडिंग और BOQ अपलोड में मदद चाहिए।' : 'Hi! I need help with GeM Tender Bidding & BOQ.'
    },
    {
      label: lang === 'hi' ? '3. Class 3 DSC टोकन' : '3. Class 3 DSC Token',
      msg: lang === 'hi' ? 'नमस्ते! मुझे नया क्लास 3 डिजिटल सिग्नेचर (DSC) बनवाना है।' : 'Hi! I need a new Class 3 DSC token.'
    },
    {
      label: lang === 'hi' ? '4. MSME / स्टार्टअप / ट्रेडमार्क' : '4. MSME / Startup / Trademark',
      msg: lang === 'hi' ? 'नमस्ते! मुझे MSME / स्टार्टअप इंडिया / ट्रेडमार्क सर्टिफिकेट बनवाना है।' : 'Hi! I need MSME / Startup India / Trademark support.'
    },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Expanded Quick Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                G
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">{PORTAL_NAME}</h4>
                <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{lang === 'hi' ? 'ऑनलाइन (9765324319)' : 'Online (9765324319)'}</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Chat Options Body */}
          <div className="p-4 bg-slate-50 space-y-2">
            <p className="text-xs font-semibold text-slate-600 mb-2">
              {lang === 'hi'
                ? 'नमस्ते! आप किस सेवा के बारे में पूछना चाहते हैं?'
                : 'Hello! How can we assist you today?'}
            </p>

            {quickOptions.map((opt, idx) => (
              <a
                key={idx}
                href={getWhatsAppLink(opt.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-2.5 bg-white hover:bg-emerald-50 rounded-xl border border-slate-200 hover:border-emerald-300 text-xs font-semibold text-slate-800 transition flex items-center justify-between"
              >
                <span>{opt.label}</span>
                <Send className="w-3 h-3 text-emerald-600" />
              </a>
            ))}

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
              <a
                href={`tel:+91${PORTAL_PHONE}`}
                className="flex-1 bg-slate-800 text-white text-center py-2 rounded-lg text-xs font-bold hover:bg-slate-900 transition flex items-center justify-center gap-1"
              >
                <Phone className="w-3 h-3" />
                <span>Call Now</span>
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenInquiry();
                }}
                className="flex-1 bg-emerald-600 text-white text-center py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition"
              >
                Custom Quote
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        id="floating-whatsapp-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95"
        aria-label="WhatsApp Support"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-white flex items-center justify-center text-[9px] font-black text-white">
          1
        </span>
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white/20 stroke-[2.2]" />
      </button>
    </div>
  );
};
