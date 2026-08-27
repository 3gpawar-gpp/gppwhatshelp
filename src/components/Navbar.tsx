import React, { useState } from 'react';
import { Phone, MessageCircle, Globe, Shield, Sparkles, Menu, X, CheckCircle2 } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenInquiry: () => void;
  onSelectCategory: (cat: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang, onOpenInquiry, onSelectCategory }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const defaultMsg = lang === 'hi'
    ? `नमस्ते Gpp Digital Seva! मुझे GeM पोर्टल और डिजिटल सेवाओं के बारे में जानकारी और सहायता चाहिए।`
    : `Hello Gpp Digital Seva! I need assistance with GeM Portal and Digital Services.`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner with phone and status */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white text-xs sm:text-sm py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 font-medium px-2 py-0.5 rounded-full border border-emerald-500/30 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {lang === 'hi' ? '24x7 ऑनलाइन सेवा चालू है' : '24x7 WhatsApp Active'}
            </span>
            <span className="hidden sm:inline text-slate-300 text-xs">
              {lang === 'hi' ? 'GeM टेंडर एवं डिजिटल समाधान' : 'GeM Portal & Digital Consultancy'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <a
              id="top-call-link"
              href={`tel:+91${PORTAL_PHONE}`}
              className="flex items-center gap-1.5 hover:text-emerald-300 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{PORTAL_PHONE_FORMATTED}</span>
            </a>

            <div className="h-3 w-px bg-slate-700 hidden sm:block"></div>

            <button
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-slate-200 px-2 py-0.5 rounded-sm transition text-xs font-semibold cursor-pointer"
              title="Switch Language"
            >
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>{lang === 'hi' ? 'English' : 'हिंदी'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 font-extrabold text-xl tracking-tight border border-emerald-400/30">
              G
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">
                  {PORTAL_NAME}
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                  Verified
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {lang === 'hi' ? 'GeM टेंडर और डिजिटल सेवा केंद्र' : 'GeM Portal & Digital Service Center'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#services" className="hover:text-emerald-700 transition">
              {lang === 'hi' ? 'सभी 17+ सेवाएं' : 'All 17+ Services'}
            </a>
            <a href="#doc-checklist" className="hover:text-emerald-700 transition">
              {lang === 'hi' ? 'डॉक्यूमेंट लिस्ट' : 'Documents Checklist'}
            </a>
            <a href="#inquiry-builder" className="hover:text-emerald-700 transition">
              {lang === 'hi' ? 'व्हाट्सएप कोटेशन' : 'WhatsApp Quote'}
            </a>
            <a href="#why-us" className="hover:text-emerald-700 transition">
              {lang === 'hi' ? 'विशेषताएं' : 'Why Us'}
            </a>
            <a href="#faqs" className="hover:text-emerald-700 transition">
              {lang === 'hi' ? 'सवाल-जवाब' : 'FAQs'}
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="nav-inquiry-btn"
              onClick={onOpenInquiry}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-4 py-2 rounded-lg font-semibold text-sm transition flex items-center gap-1.5 border border-slate-300"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'hi' ? 'त्वरित पूछताछ' : 'Quick Inquiry'}</span>
            </button>

            <a
              id="nav-whatsapp-btn"
              href={getWhatsAppLink(defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4.5 py-2 rounded-lg font-semibold text-sm transition shadow-sm hover:shadow flex items-center gap-2"
            >
              <MessageCircle className="w-4.5 h-4.5 fill-white/20" />
              <span>{lang === 'hi' ? 'व्हाट्सएप चैट' : 'Chat on WhatsApp'}</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={getWhatsAppLink(defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 text-white p-2 rounded-lg"
              title="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2 text-base font-medium text-slate-800">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-100"
            >
              {lang === 'hi' ? 'सभी 17+ GeM एवं डिजिटल सेवाएं' : 'All 17+ GeM & Digital Services'}
            </a>
            <a
              href="#doc-checklist"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-100"
            >
              {lang === 'hi' ? 'डॉक्यूमेंट चेकलिस्ट' : 'Document Checklist'}
            </a>
            <a
              href="#inquiry-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-100"
            >
              {lang === 'hi' ? 'व्हाट्सएप पूछताछ फॉर्म' : 'WhatsApp Inquiry Builder'}
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-100"
            >
              {lang === 'hi' ? 'हमारी विशेषताएं' : 'Why Choose Us'}
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-slate-100"
            >
              {lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'FAQs'}
            </a>
          </nav>

          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full bg-slate-100 text-slate-800 py-2.5 rounded-lg font-semibold text-center"
            >
              {lang === 'hi' ? 'त्वरित सेवा पूछताछ' : 'Quick Service Inquiry'}
            </button>
            <a
              href={`tel:+91${PORTAL_PHONE}`}
              className="w-full bg-slate-800 text-white py-2.5 rounded-lg font-semibold text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>कॉल करें: {PORTAL_PHONE_FORMATTED}</span>
            </a>
            <a
              href={getWhatsAppLink(defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-semibold text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'hi' ? 'व्हाट्सएप पर बात करें' : 'Open WhatsApp'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
