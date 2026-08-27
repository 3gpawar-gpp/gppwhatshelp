import React from 'react';
import { MessageCircle, Phone, ArrowRight, Clock, FileCheck2, Sparkles, CheckCircle } from 'lucide-react';
import { ServiceItem, Language } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { PORTAL_NAME, PORTAL_PHONE, getWhatsAppLink } from '../data/servicesData';

interface ServiceCardProps {
  service: ServiceItem;
  lang: Language;
  onViewDetails: (service: ServiceItem) => void;
  onQuickInquire: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  lang,
  onViewDetails,
  onQuickInquire
}) => {
  const serviceName = lang === 'hi' ? service.nameHi : service.name;
  const tagline = lang === 'hi' ? service.taglineHi : service.tagline;
  const highlights = lang === 'hi' ? service.keyHighlights.hi : service.keyHighlights.en;
  const delivery = lang === 'hi' ? service.deliveryTime.hi : service.deliveryTime.en;
  const docsCount = service.requiredDocuments.en.length;

  const whatsappMessage = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}! मुझे सर्विस *#${service.id} - ${service.name} (${service.nameHi})* की आवश्यकता है। कृपया मुझे इसकी फीस और प्रोसेस के बारे में बताएं।`
    : `Hello ${PORTAL_NAME}! I need service *#${service.id} - ${service.name}*. Please let me know the process, fees, and required documents.`;

  return (
    <div
      id={`service-card-${service.id}`}
      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-500/60 p-5 sm:p-6 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
    >
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            {/* Number badge & Icon */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-50 to-teal-100/70 border border-emerald-200/80 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-xs">
              <ServiceIcon name={service.iconName} className="w-6 h-6" />
            </div>

            <div>
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                Service #{service.id}
              </span>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{delivery}</span>
              </div>
            </div>
          </div>

          {service.isPopular && (
            <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
              <Sparkles className="w-2.5 h-2.5 text-amber-600" />
              {lang === 'hi' ? 'लोकप्रिय' : 'Popular'}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-800 transition-colors line-clamp-1">
          {serviceName}
        </h3>

        {/* Secondary Title if in English/Hindi */}
        <p className="text-xs font-semibold text-slate-500 mt-0.5 mb-2">
          {lang === 'hi' ? service.name : service.nameHi}
        </p>

        {/* Short Tagline */}
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
          {tagline}
        </p>

        {/* Key Highlights list */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100 mb-4">
          {highlights.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer and Actions */}
      <div className="pt-3 border-t border-slate-100 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2 px-1">
          <span className="flex items-center gap-1">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{docsCount} {lang === 'hi' ? 'दस्तावेज आवश्यक' : 'Documents needed'}</span>
          </span>
          <button
            onClick={() => onViewDetails(service)}
            className="text-emerald-700 font-semibold hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            <span>{lang === 'hi' ? 'पूरी प्रक्रिया देखें' : 'View Full Details'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <a
            id={`whatsapp-btn-service-${service.id}`}
            href={getWhatsAppLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{lang === 'hi' ? 'व्हाट्सएप आर्डर' : 'WhatsApp'}</span>
          </a>

          <button
            id={`inquire-btn-service-${service.id}`}
            onClick={() => onViewDetails(service)}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 px-3 rounded-xl font-semibold text-xs sm:text-sm transition border border-slate-300 flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>{lang === 'hi' ? 'विवरण व चेकलिस्ट' : 'Docs & Details'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
