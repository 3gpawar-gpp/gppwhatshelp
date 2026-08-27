import React, { useState } from 'react';
import { X, MessageCircle, Phone, CheckCircle, Clock, FileText, ArrowRight, Share2, Copy, Check, Sparkles } from 'lucide-react';
import { ServiceItem, Language } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';

interface ServiceModalProps {
  service: ServiceItem | null;
  lang: Language;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, lang, onClose }) => {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [customRemark, setCustomRemark] = useState('');

  if (!service) return null;

  const docs = lang === 'hi' ? service.requiredDocuments.hi : service.requiredDocuments.en;
  const steps = lang === 'hi' ? service.processSteps.hi : service.processSteps.en;
  const highlights = lang === 'hi' ? service.keyHighlights.hi : service.keyHighlights.en;
  const serviceName = lang === 'hi' ? service.nameHi : service.name;
  const desc = lang === 'hi' ? service.descriptionHi : service.description;
  const delivery = lang === 'hi' ? service.deliveryTime.hi : service.deliveryTime.en;

  const toggleDoc = (index: number) => {
    setCheckedDocs(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleCopyChecklist = () => {
    const text = `📋 ${service.name} (${service.nameHi})\nRequired Documents Checklist:\n` +
      docs.map((doc, idx) => `${checkedDocs[idx] ? '✅' : '▫️'} ${doc}`).join('\n') +
      `\n\nDirect WhatsApp Support: ${PORTAL_PHONE_FORMATTED} (${PORTAL_NAME})`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Generate personalized WhatsApp message with selected documents
  const readyDocsList = docs.filter((_, idx) => checkedDocs[idx]);
  const whatsappBookingMsg = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}!\n\nमुझे सर्विस *#${service.id} - ${service.name} (${service.nameHi})* के लिए आवेदन करना है।\n\n*मेरे पास तैयार दस्तावेज:* ${readyDocsList.length > 0 ? readyDocsList.join(', ') : 'सभी दस्तावेज तैयार हैं'}\n${customRemark ? `*नोट / आवश्यकता:* ${customRemark}\n` : ''}\nकृपया आगे की प्रक्रिया और फीस बताएं। धन्यवाद!`
    : `Hello ${PORTAL_NAME}!\n\nI want to apply for *#${service.id} - ${service.name}*.\n\n*Documents Ready:* ${readyDocsList.length > 0 ? readyDocsList.join(', ') : 'All standard documents ready'}\n${customRemark ? `*Remarks:* ${customRemark}\n` : ''}\nPlease guide me with the procedure and quote. Thank you!`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Strip */}
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white p-6 sm:p-7 relative">
          <button
            id="close-service-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-500/20 text-emerald-300 font-extrabold text-xs px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              SERVICE #{service.id}
            </span>
            <span className="text-slate-300 text-xs flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              {delivery}
            </span>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 shadow-inner">
              <ServiceIcon name={service.iconName} className="w-7 h-7" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
                {serviceName}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200 font-medium mt-0.5">
                {lang === 'hi' ? service.name : service.nameHi}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[72vh] overflow-y-auto">
          {/* Description */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
              {lang === 'hi' ? 'सेवा का विवरण' : 'Service Overview'}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {desc}
            </p>
          </div>

          {/* Key Highlights */}
          <div className="bg-emerald-50/60 border border-emerald-200/70 rounded-2xl p-4 sm:p-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'hi' ? 'मुख्य विशेषताएं एवं फायदे' : 'Key Highlights & Deliverables'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Required Documents Section with interactive checkbox */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {lang === 'hi' ? 'आवश्यक दस्तावेज चेकलिस्ट' : 'Required Documents Checklist'}
                </h3>
                <p className="text-xs text-slate-400">
                  {lang === 'hi' ? 'जो दस्तावेज आपके पास हैं, उनपर टिक करें:' : 'Check the documents you already have:'}
                </p>
              </div>

              <button
                onClick={handleCopyChecklist}
                className="text-xs font-semibold text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-200 transition flex items-center gap-1 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (lang === 'hi' ? 'कॉपी हो गया' : 'Copied!') : (lang === 'hi' ? 'लिस्ट कॉपी करें' : 'Copy List')}</span>
              </button>
            </div>

            <div className="space-y-2">
              {docs.map((doc, idx) => {
                const isChecked = !!checkedDocs[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleDoc(idx)}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-50/80 border-emerald-300 text-slate-900'
                        : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                        isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-xs sm:text-sm font-medium">{doc}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Process Timeline */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
              {lang === 'hi' ? 'काम पूरा करने की 4-स्टेप प्रक्रिया' : 'Step-by-Step Working Process'}
            </h3>
            <div className="space-y-2.5">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 font-medium">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Note input */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              {lang === 'hi' ? 'कोई विशेष आवश्यकता या टिप्पणी जोड़ें (वैकल्पिक):' : 'Add custom remark / requirement (Optional):'}
            </label>
            <input
              type="text"
              value={customRemark}
              onChange={(e) => setCustomRemark(e.target.value)}
              placeholder={lang === 'hi' ? 'उदा. मुझे 24 घंटे में अर्जेंट चाहिए / फर्म का नाम...' : 'e.g. Need urgent in 24 hrs / Firm name...'}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Modal Bottom CTA Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center gap-3">
          <a
            id="modal-whatsapp-submit-btn"
            href={getWhatsAppLink(whatsappBookingMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
          >
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span>{lang === 'hi' ? 'व्हाट्सएप पर अप्लाई करें (9765324319)' : 'Apply on WhatsApp (9765324319)'}</span>
          </a>

          <a
            id="modal-call-btn"
            href={`tel:+91${PORTAL_PHONE}`}
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-900 text-white py-3 px-5 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
            <span>{lang === 'hi' ? 'सीधा फोन करें' : 'Call Directly'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
