import React, { useState } from 'react';
import { Calculator, MessageCircle, FileText, CheckCircle2, Shield, Gavel, HelpCircle, ArrowRight } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language } from '../types';

interface TenderBiddingCalculatorProps {
  lang: Language;
}

export const TenderBiddingCalculator: React.FC<TenderBiddingCalculatorProps> = ({ lang }) => {
  const [tenderType, setTenderType] = useState<'goods' | 'services' | 'boq' | 'custom'>('goods');
  const [bidValueRange, setBidValueRange] = useState<string>('under_5L');
  const [hasDSC, setHasDSC] = useState<boolean>(true);
  const [hasMSME, setHasMSME] = useState<boolean>(true);
  const [bidNumber, setBidNumber] = useState<string>('');

  const tenderTypes = [
    { id: 'goods', name: lang === 'hi' ? 'उत्पाद (Goods / Products)' : 'Goods / Products' },
    { id: 'services', name: lang === 'hi' ? 'सेवाएं (Services)' : 'Services' },
    { id: 'boq', name: lang === 'hi' ? 'BOQ बिड (Bill of Quantities)' : 'BOQ Tender' },
    { id: 'custom', name: lang === 'hi' ? 'कस्टम बिड (Custom Bid)' : 'Custom Bid' },
  ];

  const valueRanges = [
    { id: 'under_5L', label: '₹0 - ₹5 लाख (Under ₹5 Lakhs)' },
    { id: '5L_25L', label: '₹5 लाख - ₹25 लाख' },
    { id: '25L_1Cr', label: '₹25 लाख - ₹1 करोड़' },
    { id: 'above_1Cr', label: '₹1 करोड़ से अधिक (Above ₹1 Cr)' },
  ];

  const whatsappTenderMsg = lang === 'hi'
    ? `नमस्ते ${PORTAL_NAME}!\n\nमुझे GeM टेंडर बिडिंग में सहायता चाहिए:\n- *टेंडर प्रकार:* ${tenderType.toUpperCase()}\n- *बिड अनुमानित मूल्य:* ${bidValueRange}\n- *DSC Class 3 उपलब्ध:* ${hasDSC ? 'हाँ' : 'नहीं (DSC भी बनवाना है)'}\n- *MSME/Udyam उपलब्ध:* ${hasMSME ? 'हाँ (EMD छूट चाहिए)' : 'नहीं'}\n${bidNumber ? `- *GeM Bid No:* ${bidNumber}\n` : ''}\nकृपया मुझे बिड पार्टिसिपेशन का प्रोसेस और फीस बताएं।`
    : `Hello ${PORTAL_NAME}!\n\nI need assistance with GeM Tender Bidding:\n- *Tender Type:* ${tenderType.toUpperCase()}\n- *Estimated Value:* ${bidValueRange}\n- *Class 3 DSC Available:* ${hasDSC ? 'Yes' : 'No (Need DSC as well)'}\n- *MSME/Udyam Available:* ${hasMSME ? 'Yes (Need EMD exemption)' : 'No'}\n${bidNumber ? `- *GeM Bid No:* ${bidNumber}\n` : ''}\nPlease provide quote and procedure.`;

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold uppercase px-3 py-1 rounded-full border border-emerald-500/30">
                {lang === 'hi' ? 'टेंडर बिड सहायता टूल' : 'GeM Tender Assistant'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white">
                {lang === 'hi' ? 'GeM टेंडर में बिड लगवाना है? तुरंत सहायता पाएं' : 'Participate & Win GeM Tenders with Expert Support'}
              </h2>
              <p className="text-sm text-slate-300 mt-1.5">
                {lang === 'hi'
                  ? 'टेक्निकल कम्प्लायंस, EMD छूट, BOQ फाइलिंग और समय पर DSC से बिड सबमिशन।'
                  : 'Technical compliance, EMD fee waivers, BOQ creation, and timely DSC submission.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    {lang === 'hi' ? '1. टेंडर का प्रकार (Tender Type):' : '1. Tender Type:'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {tenderTypes.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTenderType(t.id as any)}
                        className={`p-2.5 rounded-xl text-xs font-semibold text-left transition border cursor-pointer ${
                          tenderType === t.id
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                            : 'bg-white/10 text-slate-200 border-white/10 hover:bg-white/20'
                        }`}
                      >
                        {t.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    {lang === 'hi' ? '2. अनुमानित टेंडर मूल्य (Estimated Value):' : '2. Estimated Bid Value:'}
                  </label>
                  <select
                    value={bidValueRange}
                    onChange={(e) => setBidValueRange(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl p-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  >
                    {valueRanges.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    {lang === 'hi' ? '3. जरूरी पात्रता और टोकन स्थिति:' : '3. Prerequisites Status:'}
                  </label>

                  <div className="space-y-2">
                    <div
                      onClick={() => setHasDSC(!hasDSC)}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        hasDSC ? 'bg-emerald-950/60 border-emerald-500/60 text-white' : 'bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      <span className="text-xs font-medium">
                        {lang === 'hi' ? 'Class 3 DSC टोकन उपलब्ध है' : 'Class 3 DSC Token Available'}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-white/10">
                        {hasDSC ? (lang === 'hi' ? 'हाँ' : 'Yes') : (lang === 'hi' ? 'नहीं' : 'No')}
                      </span>
                    </div>

                    <div
                      onClick={() => setHasMSME(!hasMSME)}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                        hasMSME ? 'bg-emerald-950/60 border-emerald-500/60 text-white' : 'bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      <span className="text-xs font-medium">
                        {lang === 'hi' ? 'MSME / Udyam सर्टिफिकेट है (EMD छूट हेतु)' : 'MSME / Udyam Certificate (For EMD waiver)'}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-white/10">
                        {hasMSME ? (lang === 'hi' ? 'हाँ' : 'Yes') : (lang === 'hi' ? 'नहीं' : 'No')}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    {lang === 'hi' ? 'GeM बिड नंबर (यदि पहले से पता हो):' : 'GeM Bid Number (If available):'}
                  </label>
                  <input
                    type="text"
                    value={bidNumber}
                    onChange={(e) => setBidNumber(e.target.value)}
                    placeholder="GEM/2026/B/..."
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? '100% सही तकनीकी दस्तावेज़ीकरण व EMD छूट की गारंटी।'
                    : '100% compliant technical documentation and EMD exemption claim.'}
                </span>
              </div>

              <a
                id="tender-calc-whatsapp-btn"
                href={getWhatsAppLink(whatsappTenderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950/20" />
                <span>{lang === 'hi' ? 'टेंडर सहायता हेतु व्हाट्सएप करें (9765324319)' : 'Apply for Tender Support'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
