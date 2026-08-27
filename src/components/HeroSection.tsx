import React from 'react';
import { MessageCircle, Phone, Search, ShieldCheck, CheckCircle2, ArrowRight, Zap, Award, Sparkles } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, TRUST_STATS, getWhatsAppLink } from '../data/servicesData';
import { Language, ServiceCategory } from '../types';

interface HeroSectionProps {
  lang: Language;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: ServiceCategory;
  setActiveCategory: (cat: ServiceCategory) => void;
  onOpenInquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  onOpenInquiry
}) => {
  const whatsappHeroMsg = lang === 'hi'
    ? `नमस्ते! मुझे Gpp Digital Seva (9765324319) से GeM पोर्टल एवं डिजिटल सेवाओं के लिए बात करनी है। कृपया मदद करें।`
    : `Hello! I would like to consult with Gpp Digital Seva (9765324319) regarding GeM portal and digital services.`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
      {/* Background ambient accents */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'hi' ? 'गवर्नमेंट e-Marketplace (GeM) और डिजिटल सेवा केंद्र' : 'Government e-Marketplace (GeM) & Digital Hub'}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {lang === 'hi' ? (
              <>
                <span className="text-emerald-400">{PORTAL_NAME}</span> पर GeM टेंडर और सभी डिजिटल सेवाएं उपलब्ध
              </>
            ) : (
              <>
                Complete GeM Portal & Digital Solutions with <span className="text-emerald-400">{PORTAL_NAME}</span>
              </>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {lang === 'hi' ? (
              <>
                GeM रजिस्ट्रेशन, प्रोफाइल 100%, OEM वेंडर असेसमेंट, टेंडर बिडिंग, BOQ अपलोड, स्टार्टअप इंडिया, MSME, ट्रेडमार्क और क्लास 3 DSC की संपूर्ण सेवाएं — सीधे <span className="text-emerald-300 font-semibold underline decoration-emerald-400/50">व्हाट्सएप (WhatsApp: {PORTAL_PHONE_FORMATTED})</span> पर घर बैठे प्राप्त करें।
              </>
            ) : (
              <>
                From GeM Seller Registration & Profile Management to OEM Vendor Assessment, Tender Bidding, BOQ Uploads, Startup India, MSME, Trademark & DSC — everything managed directly over <span className="text-emerald-300 font-semibold">WhatsApp ({PORTAL_PHONE_FORMATTED})</span>.
              </>
            )}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              id="hero-whatsapp-cta"
              href={getWhatsAppLink(whatsappHeroMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-base transition shadow-lg shadow-emerald-500/25 flex items-center gap-2.5 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950/20" />
              <span>{lang === 'hi' ? 'व्हाट्सएप पर सेवा लें (9765324319)' : 'Order on WhatsApp (9765324319)'}</span>
            </a>

            <a
              id="hero-call-cta"
              href={`tel:+91${PORTAL_PHONE}`}
              className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-3.5 rounded-xl text-base transition border border-slate-600 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'hi' ? 'कॉल करें' : 'Call Now'}: {PORTAL_PHONE}</span>
            </a>

            <button
              id="hero-quick-quote-cta"
              onClick={onOpenInquiry}
              className="bg-white/10 hover:bg-white/15 text-slate-100 font-semibold px-5 py-3.5 rounded-xl text-base transition border border-white/20 flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>{lang === 'hi' ? 'तुरंत कोटेशन बनाएं' : 'Build Custom Quote'}</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="pt-4 max-w-2xl mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                id="service-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'सेवा खोजें: उदा. GeM Registration, Bidding, BOQ, DSC, MSME, Trademark, OEM...'
                    : 'Search services: e.g. GeM Registration, Bidding, BOQ, DSC, MSME, Trademark...'
                }
                className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-slate-800/90 border border-slate-600 text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-slate-400 hover:text-white p-1 text-xs uppercase font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick search tags */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3 text-xs text-slate-300">
              <span className="text-slate-400">{lang === 'hi' ? 'लोकप्रिय खोज:' : 'Popular:'}</span>
              {['GeM Registration', 'Tender Bidding', 'BOQ Upload', 'DSC Class 3', 'MSME', 'Trade Mark', 'Startup India'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-md transition cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-700/80 pt-8">
          {TRUST_STATS.map((stat, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/60 rounded-xl p-4 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                {lang === 'hi' ? stat.label : stat.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
