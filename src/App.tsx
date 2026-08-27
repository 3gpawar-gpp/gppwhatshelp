import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServiceCard } from './components/ServiceCard';
import { ServiceModal } from './components/ServiceModal';
import { QuickInquiryBuilder } from './components/QuickInquiryBuilder';
import { DocumentChecklistSection } from './components/DocumentChecklistSection';
import { TenderBiddingCalculator } from './components/TenderBiddingCalculator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { SERVICES_DATA, PORTAL_NAME, PORTAL_PHONE, PORTAL_PHONE_FORMATTED, getWhatsAppLink } from './data/servicesData';
import { Language, ServiceCategory, ServiceItem } from './types';
import { Filter, Layers, CheckCircle2, MessageCircle, Phone, ArrowUpRight, Search } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('hi');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModalService, setSelectedModalService] = useState<ServiceItem | null>(null);
  const [preselectedInquiryId, setPreselectedInquiryId] = useState<number | null>(null);

  // Category filter tabs definitions
  const categories = [
    { id: 'all', label: lang === 'hi' ? 'सभी 17+ सेवाएं' : 'All 17+ Services', count: SERVICES_DATA.length },
    { id: 'gem_core', label: lang === 'hi' ? 'GeM सेलर & प्रोफाइल' : 'GeM Core & Profile', count: SERVICES_DATA.filter(s => s.category === 'gem_core').length },
    { id: 'tender_bidding', label: lang === 'hi' ? 'टेंडर & BOQ बिडिंग' : 'Tenders & BOQ Bids', count: SERVICES_DATA.filter(s => s.category === 'tender_bidding').length },
    { id: 'business_reg', label: lang === 'hi' ? 'MSME, स्टार्टअप, TM' : 'MSME, Startup, TM', count: SERVICES_DATA.filter(s => s.category === 'business_reg').length },
    { id: 'digital_seva', label: lang === 'hi' ? 'DSC व डिजिटल सेवा' : 'DSC & Digital Seva', count: SERVICES_DATA.filter(s => s.category === 'digital_seva').length },
  ];

  // Filter services by category and search query
  const filteredServices = useMemo(() => {
    return SERVICES_DATA.filter((service) => {
      // Category match
      const matchesCategory = activeCategory === 'all' || service.category === activeCategory;

      // Search match
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const inName = service.name.toLowerCase().includes(q);
      const inNameHi = service.nameHi.toLowerCase().includes(q);
      const inTagline = service.tagline.toLowerCase().includes(q) || service.taglineHi.toLowerCase().includes(q);
      const inDesc = service.description.toLowerCase().includes(q) || service.descriptionHi.toLowerCase().includes(q);
      const inId = service.id.toString() === q.trim() || `service ${service.id}`.includes(q);

      return inName || inNameHi || inTagline || inDesc || inId;
    });
  }, [activeCategory, searchQuery]);

  const handleOpenInquiry = () => {
    const el = document.getElementById('inquiry-builder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForModal = (service: ServiceItem) => {
    setSelectedModalService(service);
  };

  const handleQuickInquireFromCard = (service: ServiceItem) => {
    setPreselectedInquiryId(service.id);
    handleOpenInquiry();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenInquiry={handleOpenInquiry}
        onSelectCategory={setActiveCategory}
      />

      {/* Hero Section with Search and Stats */}
      <HeroSection
        lang={lang}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Main Services Section */}
      <main id="services" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full mb-2">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>{lang === 'hi' ? 'सेवाओं की संपूर्ण सूची' : 'Complete Services Portfolio'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'hi' ? 'GeM पोर्टल और डिजिटल सेवाओं की लिस्ट' : 'GeM Portal & Digital Services List'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {lang === 'hi'
                ? `1 से 17 तक की सभी GeM एवं टेंडर सुविधाएं — सीधे व्हाट्सएप (${PORTAL_PHONE_FORMATTED}) पर उपलब्ध`
                : `All 17 GeM, tender, and statutory digital services available over WhatsApp.`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">
              {lang === 'hi' ? 'दिखा रहे हैं:' : 'Showing:'}
            </span>
            <span className="bg-slate-900 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
              {filteredServices.length} {lang === 'hi' ? 'सेवाएं' : 'Services'}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as ServiceCategory)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                lang={lang}
                onViewDetails={handleSelectServiceForModal}
                onQuickInquire={handleQuickInquireFromCard}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
            <Search className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">
              {lang === 'hi' ? 'कोई सेवा नहीं मिली' : 'No Services Found'}
            </h3>
            <p className="text-sm text-slate-500">
              {lang === 'hi'
                ? `"${searchQuery}" से मेल खाती कोई सेवा नहीं मिली। कृपया अन्य शब्द खोजें या सभी सेवाएं देखें।`
                : `No services matching "${searchQuery}". Try different keywords.`}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              {lang === 'hi' ? 'सभी सेवाएं रीसेट करें' : 'Reset All Filters'}
            </button>
          </div>
        )}
      </main>

      {/* Tender Bidding Support & Cost Estimator */}
      <TenderBiddingCalculator lang={lang} />

      {/* Document Checklist Explorer */}
      <DocumentChecklistSection lang={lang} />

      {/* Interactive WhatsApp Quotation / Inquiry Builder */}
      <QuickInquiryBuilder
        lang={lang}
        preselectedServiceId={preselectedInquiryId}
      />

      {/* Why Choose Us */}
      <WhyChooseUs lang={lang} />

      {/* FAQ Section */}
      <FaqSection lang={lang} />

      {/* Footer */}
      <Footer lang={lang} onSelectService={handleSelectServiceForModal} />

      {/* Service Detail Modal */}
      {selectedModalService && (
        <ServiceModal
          service={selectedModalService}
          lang={lang}
          onClose={() => setSelectedModalService(null)}
        />
      )}

      {/* Persistent Floating WhatsApp Action Widget */}
      <FloatingWhatsAppButton lang={lang} onOpenInquiry={handleOpenInquiry} />
    </div>
  );
}
