import React, { useState } from 'react';
import { MessageCircle, Phone, Sparkles, CheckCircle2, Copy, Check, Send, Layers } from 'lucide-react';
import { SERVICES_DATA, PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from '../data/servicesData';
import { Language, InquiryFormData } from '../types';
import confetti from 'canvas-confetti';

interface QuickInquiryBuilderProps {
  lang: Language;
  preselectedServiceId?: number | null;
}

export const QuickInquiryBuilder: React.FC<QuickInquiryBuilderProps> = ({ lang, preselectedServiceId }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    businessName: '',
    phone: '',
    city: '',
    serviceId: preselectedServiceId || 1,
    selectedServices: preselectedServiceId ? [preselectedServiceId] : [1, 7],
    urgency: 'normal',
    message: ''
  });

  const [copied, setCopied] = useState(false);

  const toggleService = (id: number) => {
    setFormData(prev => {
      const exists = prev.selectedServices.includes(id);
      let updated: number[];
      if (exists) {
        updated = prev.selectedServices.length > 1 ? prev.selectedServices.filter(s => s !== id) : prev.selectedServices;
      } else {
        updated = [...prev.selectedServices, id];
      }
      return {
        ...prev,
        selectedServices: updated,
        serviceId: updated[0] || 1
      };
    });
  };

  const selectedServicesList = SERVICES_DATA.filter(s => formData.selectedServices.includes(s.id));

  // Construct structured WhatsApp message
  const urgencyLabel = formData.urgency === 'immediate'
    ? (lang === 'hi' ? '🚨 अत्यंत आवश्यक (तुरंत / Immediate)' : '🚨 Immediate / Urgent')
    : formData.urgency === 'urgent'
    ? (lang === 'hi' ? '⚡ 24-48 घंटे में (24-48 Hours)' : '⚡ Urgent (24-48 Hours)')
    : (lang === 'hi' ? '⏱️ सामान्य (Normal)' : '⏱️ Standard');

  const selectedServicesText = selectedServicesList
    .map((s, idx) => `${idx + 1}. *${s.name}* (${s.nameHi})`)
    .join('\n');

  const generatedWhatsAppMsg = lang === 'hi'
    ? `*नई सेवा पूछताछ - ${PORTAL_NAME}*\n━━━━━━━━━━━━━━━━━━━━\n👤 *नाम:* ${formData.name || 'ग्राहक'}\n🏢 *फर्म/कंपनी:* ${formData.businessName || 'नॉट स्पेसिफाइड'}\n📞 *मोबाइल:* ${formData.phone || 'व्हाट्सएप चैट'}\n📍 *शहर/राज्य:* ${formData.city || 'भारत'}\n⏱️ *प्राथमिकता:* ${urgencyLabel}\n\n📋 *चयनित सेवाएं (${selectedServicesList.length}):*\n${selectedServicesText}\n\n💬 *अतिरिक्त आवश्यकता:* ${formData.message || 'कृपया कोटेशन और आवश्यक दस्तावेजों की सूची प्रदान करें।'}\n━━━━━━━━━━━━━━━━━━━━\n_सेंड टू Gpp Digital Seva (${PORTAL_PHONE_FORMATTED})_`
    : `*New Service Inquiry - ${PORTAL_NAME}*\n━━━━━━━━━━━━━━━━━━━━\n👤 *Name:* ${formData.name || 'Client'}\n🏢 *Firm/Company:* ${formData.businessName || 'Not specified'}\n📞 *Mobile:* ${formData.phone || 'WhatsApp chat'}\n📍 *City/State:* ${formData.city || 'India'}\n⏱️ *Priority:* ${urgencyLabel}\n\n📋 *Selected Services (${selectedServicesList.length}):*\n${selectedServicesText}\n\n💬 *Remarks/Requirements:* ${formData.message || 'Please provide quotation and required document list.'}\n━━━━━━━━━━━━━━━━━━━━\n_Sent to Gpp Digital Seva (${PORTAL_PHONE_FORMATTED})_`;

  const handleWhatsAppSend = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(generatedWhatsAppMsg);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="inquiry-builder" className="py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-emerald-400 text-xs font-extrabold uppercase tracking-widest bg-emerald-950/80 border border-emerald-800 px-3 py-1 rounded-full">
            {lang === 'hi' ? 'व्हाट्सएप कोटेशन जनरेटर' : 'WhatsApp Quote Builder'}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3 text-white">
            {lang === 'hi'
              ? 'एक क्लिक में व्हाट्सएप पर कोटेशन और सेवा प्राप्त करें'
              : 'Generate Your Custom Service Quotation for WhatsApp'}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            {lang === 'hi'
              ? `अपनी आवश्यकता चुनें और सीधे 9765324319 पर व्हाट्सएप मैसेज भेजें।`
              : `Select your required services and send directly to +91 9765324319 over WhatsApp.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side (7 cols) */}
          <div className="lg:col-span-7 bg-slate-800/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
              <Layers className="w-5 h-5" />
              <span>{lang === 'hi' ? '1. आवश्यक सेवाएं चुनें (Select Services)' : '1. Select Required Services'}</span>
            </h3>

            {/* Service Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {SERVICES_DATA.map((srv) => {
                const isSelected = formData.selectedServices.includes(srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => toggleService(srv.id)}
                    className={`p-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between cursor-pointer transition ${
                      isSelected
                        ? 'bg-emerald-600/30 border-emerald-400 text-white font-semibold'
                        : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-700/60'
                    }`}
                  >
                    <span className="line-clamp-1">
                      {srv.id}. {lang === 'hi' ? srv.nameHi : srv.name}
                    </span>
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ml-1.5 ${
                        isSelected ? 'bg-emerald-500 text-slate-950 font-bold' : 'border border-slate-600'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-slate-700/80 pt-5">
              <h3 className="text-lg font-bold text-emerald-300 mb-4">
                {lang === 'hi' ? '2. अपना विवरण दर्ज करें (Your Details)' : '2. Your Contact & Business Info'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {lang === 'hi' ? 'आपका नाम (Your Name)' : 'Your Name'}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. राहुल शर्मा' : 'e.g. Rahul Sharma'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {lang === 'hi' ? 'फर्म या कंपनी का नाम' : 'Business / Firm Name'}
                  </label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. मेसर्स शर्मा इंटरप्राइजेज' : 'e.g. Sharma Enterprises'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {lang === 'hi' ? 'मोबाइल नंबर (Mobile No.)' : 'Mobile Number'}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. 98XXXXXXXX' : 'e.g. 98XXXXXXXX'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {lang === 'hi' ? 'शहर / राज्य (City/State)' : 'City / State'}
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder={lang === 'hi' ? 'उदा. पुणे, महाराष्ट्र' : 'e.g. Pune, Maharashtra'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                </div>
              </div>

              {/* Priority / Urgency */}
              <div className="mt-4">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {lang === 'hi' ? 'कार्य की प्राथमिकता (Urgency):' : 'Task Urgency:'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'normal', label: lang === 'hi' ? 'सामान्य (Normal)' : 'Normal' },
                    { id: 'urgent', label: lang === 'hi' ? '24-48 घंटे (Urgent)' : '24-48 Hrs' },
                    { id: 'immediate', label: lang === 'hi' ? 'तुरंत (Immediate)' : 'Immediate' }
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgency: lvl.id as any })}
                      className={`py-2 px-2 text-xs rounded-xl font-semibold border transition cursor-pointer ${
                        formData.urgency === lvl.id
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                          : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div className="mt-4">
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {lang === 'hi' ? 'अतिरिक्त नोट या आवश्यकता:' : 'Additional Requirement / Remarks:'}
                </label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={
                    lang === 'hi'
                      ? 'उदा. मुझे GeM पर सेलर अकाउंट और साथ में क्लास 3 DSC भी बनवाना है...'
                      : 'e.g. Need GeM seller account setup along with Class 3 DSC token...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          {/* Live Preview Side (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-950 rounded-3xl p-6 border border-emerald-500/40 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    {lang === 'hi' ? 'व्हाट्सएप संदेश पूर्वावलोकन' : 'Live WhatsApp Message Preview'}
                  </span>
                </div>
                <button
                  onClick={handleCopyMessage}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (lang === 'hi' ? 'कॉपी हुआ' : 'Copied!') : (lang === 'hi' ? 'कॉपी करें' : 'Copy')}</span>
                </button>
              </div>

              {/* Chat Bubble Simulation */}
              <div className="bg-emerald-950/30 border border-emerald-900/60 rounded-2xl p-4 text-xs font-mono text-emerald-100 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                {generatedWhatsAppMsg}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-2.5">
                <a
                  id="inquiry-send-whatsapp-btn"
                  href={getWhatsAppLink(generatedWhatsAppMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppSend}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3.5 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950/20" />
                  <span>
                    {lang === 'hi'
                      ? `व्हाट्सएप पर भेजें (${PORTAL_PHONE_FORMATTED})`
                      : `Send via WhatsApp (${PORTAL_PHONE_FORMATTED})`}
                  </span>
                </a>

                <a
                  href={`tel:+91${PORTAL_PHONE}`}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 border border-slate-700"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>{lang === 'hi' ? 'सीधा कॉल करके बात करें' : 'Call Directly'}: {PORTAL_PHONE_FORMATTED}</span>
                </a>
              </div>

              <div className="mt-4 text-center">
                <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{lang === 'hi' ? '100% सुरक्षित और गोपनीय परामर्श' : '100% Secure & Confidential'}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
