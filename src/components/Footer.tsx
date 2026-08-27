import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, SERVICES_DATA, getWhatsAppLink } from '../data/servicesData';
import { Language, ServiceItem } from '../types';

interface FooterProps {
  lang: Language;
  onSelectService: (service: ServiceItem) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onSelectService }) => {
  const defaultWhatsAppMsg = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}! मुझे डिजिटल और GeM पोर्टल सेवाओं की जानकारी चाहिए।`
    : `Hello ${PORTAL_NAME}! I need details about your digital and GeM services.`;

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      {/* Contact Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-emerald-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full mb-2 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'hi' ? 'सीधा संपर्क केंद्र' : 'Direct Helpline & WhatsApp'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {lang === 'hi'
                ? 'आज ही अपने बिजनेस को GeM पोर्टल पर रजिस्टर करें'
                : 'Empower Your Business on GeM & Digital Portals'}
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              {lang === 'hi'
                ? `कॉल या व्हाट्सएप करें: ${PORTAL_PHONE_FORMATTED} — तुरंत उत्तर और तेज समाधान।`
                : `Call or WhatsApp: ${PORTAL_PHONE_FORMATTED} — Instant response and fast processing.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              id="footer-whatsapp-cta"
              href={getWhatsAppLink(defaultWhatsAppMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-sm transition flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950/20" />
              <span>WhatsApp: {PORTAL_PHONE}</span>
            </a>

            <a
              id="footer-call-cta"
              href={`tel:+91${PORTAL_PHONE}`}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-sm transition border border-white/20 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>Call: {PORTAL_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-extrabold text-lg">
                G
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {PORTAL_NAME}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pr-4">
              {lang === 'hi'
                ? `${PORTAL_NAME} भारत भर के सप्लायर्स, मैन्युफैक्चरर्स और व्यापारियों के लिए GeM पोर्टल रजिस्ट्रेशन, टेंडर बिडिंग, BOQ अपलोड, OEM असेसमेंट, MSME, DSC और ट्रेडमार्क की सम्पूर्ण डिजिटल कंसल्टेंसी सेवा प्रदान करता है।`
                : `${PORTAL_NAME} provides end-to-end consulting and facilitation for GeM Portal registration, tender bids, BOQ uploads, OEM vendor assessment, MSME, Class 3 DSC, and Trademark registrations across India.`}
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:+91${PORTAL_PHONE}`} className="hover:text-emerald-400 transition font-bold">
                  {PORTAL_PHONE_FORMATTED} / {PORTAL_PHONE}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24x7 WhatsApp Service Helpline</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Maharashtra, India (All India Online Service)</span>
              </div>
            </div>
          </div>

          {/* Col 2: GeM Core Services */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 mb-3">
              GeM Core Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(0, 7).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onSelectService(srv)}
                    className="hover:text-emerald-400 text-left transition cursor-pointer"
                  >
                    {srv.id}. {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Tender & Bidding */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 mb-3">
              Tender & Bidding
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(7, 13).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onSelectService(srv)}
                    className="hover:text-emerald-400 text-left transition cursor-pointer"
                  >
                    {srv.id}. {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Business & Digital Seva */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 mb-3">
              Certificates & Registrations
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES_DATA.slice(13, 20).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onSelectService(srv)}
                    className="hover:text-emerald-400 text-left transition cursor-pointer"
                  >
                    {srv.id}. {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-[11px] text-slate-400 space-y-3">
          <p className="leading-relaxed">
            <strong>Disclaimer:</strong> {PORTAL_NAME} is a private consultancy & digital service facilitation center providing advisory and documentation assistance for government portals like GeM, MSME Udyam, MCA, and IP India. We are not directly affiliated with or a government agency. All trademarks, portal names, and logos belong to their respective owners.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2">
            <p>
              © {new Date().getFullYear()} {PORTAL_NAME}. All Rights Reserved. Mobile / WhatsApp: {PORTAL_PHONE_FORMATTED}
            </p>
            <p className="text-slate-400 flex items-center gap-1">
              <span>Made with dedication for Indian Entrepreneurs</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
