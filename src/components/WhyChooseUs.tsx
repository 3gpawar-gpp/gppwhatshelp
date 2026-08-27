import React from 'react';
import { ShieldCheck, Zap, MessageCircle, FileCheck, Headphones, Award, CheckCircle } from 'lucide-react';
import { PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED } from '../data/servicesData';
import { Language } from '../types';

interface WhyChooseUsProps {
  lang: Language;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ lang }) => {
  const features = [
    {
      icon: MessageCircle,
      title: lang === 'hi' ? 'सीधा व्हाट्सएप वन-ऑन-वन सपोर्ट' : 'Direct 1-on-1 WhatsApp Support',
      desc: lang === 'hi'
        ? `दस्तावेज भेजने से लेकर स्टेटस अपडेट तक सब कुछ सीधे आपके व्हाट्सएप (${PORTAL_PHONE_FORMATTED}) पर।`
        : `From sending documents to live progress updates, everything happens seamlessly on WhatsApp.`
    },
    {
      icon: Award,
      title: lang === 'hi' ? 'GeM एवं सरकारी टेंडर के विशेषज्ञ' : 'GeM & Government Tender Experts',
      desc: lang === 'hi'
        ? 'GeM 4.0 पोर्टल के सभी नियमों, सेलर कैटलॉग, OEM वेंडर असेसमेंट और BOQ टेंडर में प्रमाणित अनुभव।'
        : 'Deep expertise in GeM 4.0 guidelines, OEM vendor assessments, QCI exemptions, and BOQ bidding.'
    },
    {
      icon: Zap,
      title: lang === 'hi' ? 'फास्ट टर्नअराउंड (Same Day Service)' : 'Super Fast Turnaround Time',
      desc: lang === 'hi'
        ? 'DSC मात्र 30 मिनट में, MSME 2 घंटे में, और GeM रजिस्ट्रेशन 24-48 घंटों में पूरा।'
        : 'DSC in 30 minutes, MSME in 2 hours, and GeM profile completed within 24-48 hours.'
    },
    {
      icon: FileCheck,
      title: lang === 'hi' ? '100% रिजेक्शन-फ्री डॉक्यूमेंटेशन' : '100% Error-Free Documentation',
      desc: lang === 'hi'
        ? 'बिड और कैटलॉग रिजेक्ट होने से बचाने के लिए बहुस्तरीय तकनीकी जांच और सही HSN मैपिंग।'
        : 'Multi-point verification to prevent bid disqualifications and catalog rejections.'
    },
    {
      icon: ShieldCheck,
      title: lang === 'hi' ? 'डेटा सुरक्षा एवं पूर्ण गोपनीयता' : 'Data Privacy & Security',
      desc: lang === 'hi'
        ? 'आपके सभी बिजनेस दस्तावेज और व्यक्तिगत पहचान केवल सरकारी पोर्टल कार्य हेतु सुरक्षित उपयोग किए जाते हैं।'
        : 'Your business confidential records and KYC documents are handled with utmost security.'
    },
    {
      icon: Headphones,
      title: lang === 'hi' ? 'एंड-टू-एंड पोस्ट आर्डर सहायता' : 'End-to-End Post Order Support',
      desc: lang === 'hi'
        ? 'रजिस्ट्रेशन से लेकर आर्डर मिलने पर इनवॉइस जनरेशन, CRAC और पेमेंट फॉलो-अप तक निरंतर साथ।'
        : 'Complete assistance from registration to invoice generation, CRAC tracking, and payment clearance.'
    }
  ];

  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-emerald-700 text-xs font-extrabold uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            {lang === 'hi' ? 'विश्वास का आधार' : 'Why Businesses Trust Us'}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
            {lang === 'hi' ? `क्यों चुनें ${PORTAL_NAME}?` : `Why Choose ${PORTAL_NAME}?`}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {lang === 'hi'
              ? `सरकारी ई-मार्केटप्लेस (GeM) और डिजिटल सेवा में सैकड़ों व्यापारियों का भरोसेमंद साथी।`
              : `Reliable, transparent, and dedicated partner for GeM vendors and businesses across India.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-500/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
