import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone } from 'lucide-react';
import { FAQ_DATA, PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language } from '../types';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const whatsappFaqMsg = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}! मेरा एक सवाल है। कृपया मेरी समस्या में मदद करें।`
    : `Hello ${PORTAL_NAME}! I have a question regarding your services. Please assist.`;

  return (
    <section id="faqs" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-emerald-700 text-xs font-extrabold uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
            {lang === 'hi' ? 'सामान्य प्रश्न' : 'Frequently Asked Questions'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
            {lang === 'hi'
              ? 'अक्सर पूछे जाने वाले सवाल और उनके जवाब'
              : 'Common Questions on GeM & Digital Services'}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {lang === 'hi'
              ? 'यदि आपका कोई अन्य सवाल है, तो आप सीधे हमारे व्हाट्सएप पर पूछ सकते हैं।'
              : 'Have another question? You can ask our team directly on WhatsApp.'}
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const question = lang === 'hi' ? faq.q : faq.qEn;
            const answer = lang === 'hi' ? faq.a : faq.aEn;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-4 sm:p-5 font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition cursor-pointer"
                >
                  <span className="text-sm sm:text-base flex items-start gap-2">
                    <span className="text-emerald-600 font-extrabold">Q{idx + 1}.</span>
                    <span>{question}</span>
                  </span>
                  <div className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-600" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 border-t border-slate-100 leading-relaxed bg-emerald-50/20">
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions card */}
        <div className="mt-8 bg-white rounded-2xl p-6 border border-emerald-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-bold text-slate-900">
              {lang === 'hi' ? 'क्या आपका कोई और सवाल है?' : 'Have a custom question or specific tender?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {lang === 'hi'
                ? `हमारे विशेषज्ञ से सीधे व्हाट्सएप (${PORTAL_PHONE_FORMATTED}) पर बात करें।`
                : `Chat with our GeM expert directly on WhatsApp (${PORTAL_PHONE_FORMATTED}).`}
            </p>
          </div>

          <a
            id="faq-whatsapp-cta"
            href={getWhatsAppLink(whatsappFaqMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition flex items-center gap-2 shadow-sm shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{lang === 'hi' ? 'व्हाट्सएप पर पूछें' : 'Ask on WhatsApp'}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
