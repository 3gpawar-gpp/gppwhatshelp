import React, { useState } from 'react';
import { FileCheck, MessageCircle, Copy, Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { SERVICES_DATA, PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language } from '../types';

interface DocumentChecklistSectionProps {
  lang: Language;
}

export const DocumentChecklistSection: React.FC<DocumentChecklistSectionProps> = ({ lang }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  const selectedService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];
  const docs = lang === 'hi' ? selectedService.requiredDocuments.hi : selectedService.requiredDocuments.en;
  const serviceName = lang === 'hi' ? selectedService.nameHi : selectedService.name;

  const handleCopy = () => {
    const text = `📄 *Required Documents for ${selectedService.name}*:\n` +
      docs.map((d, i) => `${i + 1}. ${d}`).join('\n') +
      `\n\nDirect WhatsApp Support: ${PORTAL_PHONE_FORMATTED} (${PORTAL_NAME})`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappMsg = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}! मैं *${selectedService.name} (${selectedService.nameHi})* के लिए आवश्यक दस्तावेज व्हाट्सएप पर भेज रहा हूँ। कृपया जांच कर प्रक्रिया शुरू करें।`
    : `Hello ${PORTAL_NAME}! I am sending the required documents for *${selectedService.name}* over WhatsApp. Please verify and proceed.`;

  return (
    <section id="doc-checklist" className="py-16 bg-slate-50 border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-emerald-700 text-xs font-extrabold uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            {lang === 'hi' ? 'दस्तावेज़ सहायता' : 'Document Verification'}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
            {lang === 'hi'
              ? 'किस सेवा के लिए कौन-से दस्तावेज चाहिए? यहां देखें'
              : 'Required Documents Checklist for Each Service'}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {lang === 'hi'
              ? 'सेवा चुनें, आवश्यक कागजात देखें और सीधे 9765324319 पर व्हाट्सएप करें।'
              : 'Select any service below to view required documents and send them via WhatsApp.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Service Selector Tabs */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 shadow-xs max-h-[500px] overflow-y-auto space-y-1.5">
            <div className="px-3 py-2 text-xs font-extrabold uppercase text-slate-400">
              {lang === 'hi' ? 'सेवा का चयन करें' : 'Select Service'}
            </div>
            {SERVICES_DATA.map((srv) => {
              const active = srv.id === selectedServiceId;
              return (
                <button
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-between cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="line-clamp-1">
                    {srv.id}. {lang === 'hi' ? srv.nameHi : srv.name}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Documents Display */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                  Service #{selectedService.id}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                  {serviceName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {lang === 'hi' ? selectedService.name : selectedService.nameHi}
                </p>
              </div>

              <button
                onClick={handleCopy}
                className="text-xs font-semibold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl border border-slate-200 transition flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? (lang === 'hi' ? 'कॉपी हो गया' : 'Copied!') : (lang === 'hi' ? 'डॉक्यूमेंट लिस्ट कॉपी करें' : 'Copy List')}</span>
              </button>
            </div>

            {/* Document Checklist Items */}
            <div className="mt-6 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                {lang === 'hi' ? 'आवश्यक दस्तावेजों की सूची:' : 'Required Document Checklist:'}
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {docs.map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition"
                  >
                    <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{doc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct WhatsApp send */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? 'सभी दस्तावेज सुरक्षित एवं केवल सरकारी पोर्टल रजिस्ट्रेशन के लिए प्रयुक्त होते हैं।'
                    : 'All documents are safely handled strictly for portal verification.'}
                </span>
              </div>

              <a
                id="doc-send-whatsapp-btn"
                href={getWhatsAppLink(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4.5 h-4.5 fill-white/20" />
                <span>{lang === 'hi' ? 'दस्तावेज व्हाट्सएप पर भेजें (9765324319)' : 'Send Documents on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
