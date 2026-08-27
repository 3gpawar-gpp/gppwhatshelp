import { ServiceItem } from '../types';

export const PORTAL_PHONE = "9765324319";
export const PORTAL_PHONE_FORMATTED = "+91 97653 24319";
export const PORTAL_NAME = "Gpp Digital Seva";
export const PORTAL_EMAIL = "gppdigitalseva@gmail.com";
export const PORTAL_HOURS = "24x7 WhatsApp Service (Mon - Sun)";

export function getWhatsAppLink(message: string, phone: string = PORTAL_PHONE): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message.trim());
  const finalPhone = cleanPhone.startsWith('91') && cleanPhone.length === 12 ? cleanPhone : `91${cleanPhone}`;
  return `https://wa.me/${finalPhone}?text=${encodedText}`;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    slug: 'gem-registration',
    name: 'GeM Registration',
    nameHi: 'GeM रजिस्ट्रेशन (विक्रेता / क्रेता पंजीकरण)',
    category: 'gem_core',
    isPopular: true,
    tagline: 'Primary & Secondary seller registration on Government e-Marketplace',
    taglineHi: 'सरकारी ई-मार्केटप्लेस (GeM) पर प्राथमिक और द्वितीयक सेलर प्रोफाइल बनाएं',
    description: 'Complete registration process for Sellers, Service Providers, and Buyers on the Government e-Marketplace (GeM) portal with Aadhaar/PAN authentication, bank verification, and key persons setup.',
    descriptionHi: 'गवर्नमेंट ई-मार्केटप्लेस (GeM) पर विक्रेता, सेवा प्रदाता और खरीदार का संपूर्ण रजिस्ट्रेशन, आधार व पैन सत्यापन, बैंक खाता और मुख्य व्यक्ति का सेटअप।',
    iconName: 'UserCheck',
    deliveryTime: {
      en: '24 - 48 Hours',
      hi: '24 से 48 घंटे में'
    },
    keyHighlights: {
      en: ['Primary & Secondary Account Setup', 'GSTIN & PAN validation', 'Bank Account Verification', 'Role Assignment'],
      hi: ['प्राइमरी एवं सेकेंडरी अकाउंट सेटअप', 'जीएसटी एवं पैन का सत्यापन', 'बैंक खाता सत्यापन', 'रोल असाइनमेंट व यूजर क्रिएशन']
    },
    requiredDocuments: {
      en: ['Aadhaar Card of Authorized Person', 'PAN Card of Business/Individual', 'GST Registration Certificate', 'Cancelled Cheque or Bank Passbook', 'Active Mobile Number & Email linked with Aadhaar'],
      hi: ['अधिकृत व्यक्ति का आधार कार्ड', 'फर्म या व्यक्ति का पैन कार्ड', 'जीएसटी रजिस्ट्रेशन सर्टिफिकेट', 'कैंसिल चेक या बैंक पासबुक', 'आधार से लिंक चालू मोबाइल नंबर और ईमेल']
    },
    processSteps: {
      en: ['Send documents on WhatsApp (9765324319)', 'Aadhaar OTP & PAN validation', 'Business detail & bank verification', 'GeM ID creation & handover'],
      hi: ['व्हाट्सएप पर दस्तावेज भेजें (9765324319)', 'आधार ओटीपी और पैन सत्यापन', 'फर्म व बैंक विवरण सत्यापन', 'GeM यूजर आईडी व पासवर्ड जनरेशन']
    }
  },
  {
    id: 2,
    slug: 'profile-management',
    name: 'Profile Management',
    nameHi: 'GeM प्रोफाइल मैनेजमेंट (100% कम्प्लीशन)',
    category: 'gem_core',
    tagline: 'Achieve 100% GeM profile score with statutory details & compliance',
    taglineHi: 'अपने GeM प्रोफाइल को 100% पूरा करें ताकि टेंडर में कोई रुकावट न आए',
    description: 'End-to-end profile optimization including turnover details, ITR data, tax assessment, registered office addresses, manufacturing locations, and caution money payment guidance.',
    descriptionHi: 'GeM प्रोफाइल में टर्नओवर अपडेट, पिछले 3 साल का ITR डेटा, टैक्स असेसमेंट, कार्यालय/फैक्ट्री का पता, और कॉशन मनी का सही भुगतान एवं 100% प्रोफाइल स्कोर।',
    iconName: 'ShieldCheck',
    deliveryTime: {
      en: 'Same Day / 24 Hours',
      hi: 'उसी दिन / 24 घंटे में'
    },
    keyHighlights: {
      en: ['100% Profile Score Guarantee', 'ITR & Turnover linking', 'Caution Money deposit guidance', 'Key Persons & Address setup'],
      hi: ['100% प्रोफाइल स्कोर की गारंटी', 'ITR और टर्नओवर का वेरिफिकेशन', 'कॉशन मनी डिपॉजिट में सहायता', 'अतिरिक्त शाखा व पता जोड़ना']
    },
    requiredDocuments: {
      en: ['GeM Login Credentials', 'Last 3 Years ITR Acknowledgement', 'Annual Turnover details', 'Office address proofs'],
      hi: ['GeM लॉगिन आईडी व पासवर्ड', 'पिछले 3 वर्षों की ITR पावती', 'वार्षिक टर्नओवर का विवरण', 'दुकान/कार्यालय के पते का प्रमाण']
    },
    processSteps: {
      en: ['Review existing profile status', 'Update missing compliance data', 'Verify caution money status', 'Deliver 100% verified profile'],
      hi: ['वर्तमान प्रोफाइल का ऑडिट', 'अधूरे डेटा व ITR का अपडेशन', 'कॉशन मनी की स्थिति जाँचना', '100% पूरा प्रोफाइल तैयार']
    }
  },
  {
    id: 3,
    slug: 'brand-listing',
    name: 'Brand Listing',
    nameHi: 'ब्रांड लिस्टिंग (GeM Brand Approval)',
    category: 'gem_core',
    isPopular: true,
    tagline: 'List your registered/unregistered trademark brand on GeM portal',
    taglineHi: 'अपने ब्रांड या ट्रेडमार्क को GeM पोर्टल पर अप्रूव करवाएं',
    description: 'Get your brand approved on the GeM portal. We handle registered trademark mapping, un-registered brand applications, OEM authorization, and brand documentation.',
    descriptionHi: 'GeM पोर्टल पर अपना ब्रांड रजिस्टर और अप्रूव कराएं। रजिस्टर्ड ट्रेडमार्क मैपिंग, अनरजिस्टर्ड ब्रांड अप्रूवल और OEM ऑथराइजेशन का काम तेजी से।',
    iconName: 'Tag',
    deliveryTime: {
      en: '2 - 4 Working Days',
      hi: '2 से 4 कार्यदिवस'
    },
    keyHighlights: {
      en: ['Trademark Certificate validation', 'Unregistered Brand approval support', 'Brand logo & packaging proofing', 'Zero rejection assistance'],
      hi: ['ट्रेडमार्क सर्टिफिकेट वेरिफिकेशन', 'अनरजिस्टर्ड ब्रांड अप्रूवल सहायता', 'ब्रांड लोगो और पैकेजिंग प्रूफिंग', 'रिजेक्शन से बचाव की पूरी गारंटी']
    },
    requiredDocuments: {
      en: ['Trade Mark (TM) Certificate / Application', 'Brand Logo (High Resolution)', 'Product images with brand name printed', 'Domain or authorization letter (if applicable)'],
      hi: ['ट्रेडमार्क सर्टिफिकेट या एप्लीकेशन', 'ब्रांड का साफ लोगो', 'ब्रांड नाम छपे हुए उत्पाद की फोटो', 'ऑथराइजेशन लेटर (यदि लागू हो)']
    },
    processSteps: {
      en: ['Brand eligibility check', 'Prepare GeM brand application dossier', 'Submission to GeM Brand admin', 'Approval tracking and catalog enablement'],
      hi: ['ब्रांड पात्रता की जांच', 'दस्तावेज व फोटो तैयार करना', 'GeM एडमिन को आवेदन भेजना', 'ब्रांड अप्रूवल प्राप्त करना']
    }
  },
  {
    id: 4,
    slug: 'oem-panel-vendor-assessment',
    name: 'OEM Panel Process - Vendor Assessment',
    nameHi: 'OEM पैनल प्रोसेस - वेंडर असेसमेंट (QCI)',
    category: 'gem_core',
    tagline: 'Original Equipment Manufacturer (OEM) status & QCI assessment support',
    taglineHi: 'निर्माताओं (OEM) के लिए QCI वेंडर असेसमेंट और पैनल अप्रूवल सेवा',
    description: 'Complete guidance and documentation for Original Equipment Manufacturers (OEM) to clear Quality Council of India (QCI) vendor assessment or obtain exemption through NSIC / BIS / MSME.',
    descriptionHi: 'ओरिजिनल इक्विपमेंट मैन्युफैक्चरर (OEM) स्टेटस प्राप्त करने के लिए QCI वेंडर असेसमेंट फॉर्म, फैक्ट्री इंस्पेक्शन डॉक्युमेंट्स और असेसमेंट छूट (Exemption) में पूरी मदद।',
    iconName: 'Factory',
    deliveryTime: {
      en: '5 - 10 Working Days',
      hi: '5 से 10 कार्यदिवस'
    },
    keyHighlights: {
      en: ['QCI Vendor Assessment form filing', 'Manufacturing capability proofing', 'Assessment exemption documentation', 'BIS / ISO certificate mapping'],
      hi: ['QCI वेंडर असेसमेंट फॉर्म भरना', 'मैन्युफैक्चरिंग कैपेसिटी डॉक्युमेंटेशन', 'वेंडर असेसमेंट छूट की प्रक्रिया', 'BIS / ISO सर्टिफिकेट मैपिंग']
    },
    requiredDocuments: {
      en: ['Factory / Workshop License & Electricity Bill', 'Machinery & Equipment List with invoices', 'Quality certifications (ISO/BIS)', 'Pollution NOC / Industrial licenses', 'GST & Financial balance sheets'],
      hi: ['फैक्ट्री/वर्कशॉप का लाइसेंस और बिजली बिल', 'मशीनों की सूची और इनवॉइस', 'क्वालिटी सर्टिफिकेट (ISO/BIS)', 'पॉल्यूशन एनओसी / इंडस्ट्रियल लाइसेंस', 'जीएसटी और ऑडिट बैलेंस शीट']
    },
    processSteps: {
      en: ['OEM eligibility & category review', 'Online application with supporting docs', 'Desktop assessment assistance', 'Video assessment guidance and final OEM badge'],
      hi: ['OEM पात्रता की समीक्षा', 'दस्तावेज अपलोड व फीस भुगतान', 'डेस्कटॉप असेसमेंट सहायता', 'वीडियो असेसमेंट सपोर्ट व OEM स्टेटस']
    }
  },
  {
    id: 5,
    slug: 'catalog-uploading',
    name: 'Products / Service Catalog Uploading',
    nameHi: 'प्रोडक्ट्स एवं सर्विस कैटलॉग अपलोडिंग',
    category: 'gem_core',
    isPopular: true,
    tagline: 'High-converting product & service listings in all GeM categories',
    taglineHi: 'अपने सभी उत्पादों और सेवाओं को सही कैटेगरी में GeM पर लिस्ट करवाएं',
    description: 'Bulk and single product/service listing on GeM with accurate HSN codes, specifications, high-res images, pricing formula, test reports, and compliance data.',
    descriptionHi: 'GeM पोर्टल पर सभी प्रकार के उत्पादों और सेवाओं की सिंगल व बल्क लिस्टिंग। सही HSN कोड, टेक्निकल स्पेसिफिकेशन, फोटो और टेस्ट रिपोर्ट के साथ।',
    iconName: 'UploadCloud',
    deliveryTime: {
      en: '24 - 48 Hours',
      hi: '24 से 48 घंटे'
    },
    keyHighlights: {
      en: ['Single & Bulk Catalog Upload', 'HSN & Tax mapping', 'Technical compliance parameters', 'Product image enhancement'],
      hi: ['सिंगल और बल्क कैटलॉग अपलोड', 'HSN कोड एवं टैक्स मैपिंग', 'टेक्निकल स्पेसिफिकेशन का सही मिलान', 'उत्पाद की अच्छी तस्वीरें तैयार करना']
    },
    requiredDocuments: {
      en: ['Product Name, Model & Specs Sheet', 'High quality Product Images', 'Selling Price & MRP', 'Test Reports / Lab Certifications (if required)', 'HSN Code & GST rate'],
      hi: ['उत्पाद का नाम, मॉडल व स्पेसिफिकेशन', 'उत्पाद की साफ फोटो', 'एमआरपी और बिक्री मूल्य', 'लैब टेस्ट रिपोर्ट (यदि आवश्यक हो)', 'HSN कोड व टैक्स दर']
    },
    processSteps: {
      en: ['Select right GeM category & quadrant', 'Enter technical specifications & pricing', 'Upload images & test reports', 'Publish and monitor approval status'],
      hi: ['सही GeM कैटेगरी का चयन', 'टेक्निकल डिटेल व प्राइसिंग भरना', 'फोटो और रिपोर्ट अपलोड करना', 'पब्लिश कर अप्रूवल प्राप्त करना']
    }
  },
  {
    id: 6,
    slug: 'catalog-management',
    name: 'Catalog Management',
    nameHi: 'कैटलॉग मैनेजमेंट एवं पेयरिंग (Pairing Support)',
    category: 'gem_core',
    tagline: 'Inventory updates, price revisions, pairing with existing listings',
    taglineHi: 'पुराने कैटलॉग को अपडेट करें, कीमतें बदलें और नए उत्पादों को पेयर करें',
    description: 'Continuous maintenance of your GeM product catalog. Includes price updates, stock replenishment, pairing (mapping) with existing items, fixing rejected catalogs, and category quadrant shifting.',
    descriptionHi: 'GeM कैटलॉग का नियमित रख-रखाव, कीमतों में बदलाव, स्टॉक अपडेट, दूसरे सेलर के कैटलॉग से पेयरिंग (Pairing), रिजेक्ट हुए कैटलॉग को सुधारना।',
    iconName: 'Layers',
    deliveryTime: {
      en: 'Same Day / Ongoing',
      hi: 'उसी दिन / लगातार सेवा'
    },
    keyHighlights: {
      en: ['Catalog Pairing & Cloning', 'Price & Stock updating', 'Discontinued item management', 'Fixing catalog rejection errors'],
      hi: ['कैटलॉग पेयरिंग और क्लोनिंग', 'कीमत और स्टॉक में त्वरित बदलाव', 'आउट ऑफ स्टॉक उत्पादों का प्रबंधन', 'रिजेक्शन एरर का तत्काल समाधान']
    },
    requiredDocuments: {
      en: ['GeM Login details', 'List of products to update / pair', 'New pricing & quantities', 'Competitor product links (for pairing)'],
      hi: ['GeM लॉगिन विवरण', 'अपडेट या पेयर करने वाले उत्पादों की सूची', 'नया मूल्य और स्टॉक संख्या', 'पेयरिंग के लिए प्रोडक्ट लिंक']
    },
    processSteps: {
      en: ['Analyze existing catalog health', 'Execute pairing or price revision', 'Submit for admin approval', 'Confirm live status in marketplace'],
      hi: ['वर्तमान कैटलॉग की जांच', 'पेयरिंग अथवा प्राइस रिवीजन करना', 'एडमिन अप्रूवल सबमिट करना', 'मार्केटप्लेस में लाइव देखना']
    }
  },
  {
    id: 7,
    slug: 'gem-tender-bidding',
    name: 'GeM Tender Bidding',
    nameHi: 'GeM टेंडर बिडिंग (एंड-टू-एंड बिड पार्टिसिपेशन)',
    category: 'tender_bidding',
    isPopular: true,
    tagline: 'End-to-end GeM tender search, technical bid compilation & participation',
    taglineHi: 'सरकारी टेंडर खोजना, टेक्निकल डॉक्यूमेंट्स बनाना और सफल बिड लगाना',
    description: 'Professional tender bidding service on GeM. We find relevant government bids for your business, prepare technical and financial eligibility documents, upload EMD/MSME exemption, and submit bids accurately before deadline.',
    descriptionHi: 'GeM पर सरकारी टेंडर्स में भाग लेने की पूरी सेवा। आपके व्यापार अनुसार सही टेंडर खोजना, टेक्निकल व फाइनेंशियल बिड तैयार करना, EMD छूट और समय पर बिड सबमिशन।',
    iconName: 'Gavel',
    deliveryTime: {
      en: 'Before Bid Deadline (2-24 Hrs)',
      hi: 'बिड समय सीमा से पहले (2-24 घंटे)'
    },
    keyHighlights: {
      en: ['Daily relevant bid alerts', 'Technical compliance sheet creation', 'EMD / MSME exemption claim', 'Financial bid calculation & submission'],
      hi: ['दैनिक टेंडर अलर्ट व सर्च', 'टेक्निकल कम्प्लायंस शीट तैयार करना', 'EMD एवं टेंडर फीस छूट का लाभ', 'फाइनेंशियल बिड भरना व सबमिशन']
    },
    requiredDocuments: {
      en: ['GeM Bid Number / Document', 'Digital Signature Certificate (DSC)', 'Turnover / Balance Sheet & ITR', 'Past Performance / Experience Certificates', 'OEM Authorization (if asked)'],
      hi: ['GeM बिड नंबर / डॉक्यूमेंट', 'डिजिटल सिग्नेचर (DSC)', 'टर्नओवर सर्टिफिकेट / ITR', 'पुराने कार्य अनुभव (Work Order)', 'OEM ऑथराइजेशन लेटर (यदि मांगा हो)']
    },
    processSteps: {
      en: ['Bid document analysis & checklist', 'Draft technical documents & undertakings', 'DSC verification & token signing', 'Submit bid and share participation receipt'],
      hi: ['बिड डॉक्युमेंट की शर्तें समझना', 'सारे आवश्यक शपथ पत्र व फाइल बनाना', 'DSC सिग्नेचर से ऑथेंटिकेशन', 'सफलतापूर्वक सबमिट कर रसीद देना']
    }
  },
  {
    id: 8,
    slug: 'invoice-generation-order-tracking',
    name: 'Invoice Generation & Order Tracking',
    nameHi: 'इनवॉइस जनरेशन एवं आर्डर ट्रैकिंग (CRAC / Payment)',
    category: 'gem_core',
    tagline: 'Generate GeM invoices, track consignee CRAC & speed up payments',
    taglineHi: 'GeM पोर्टल पर इनवॉइस बनाना, माल की डिलीवरी व CRAC भुगतान ट्रैक करना',
    description: 'Full post-order support on GeM. Generating compliant GeM e-invoices, uploading dispatch details, coordinating Consignee Receipt and Acceptance Certificate (CRAC), and resolving payment delays.',
    descriptionHi: 'आर्डर मिलने के बाद GeM ई-इनवॉइस जनरेट करना, डिस्पैच विवरण भरना, कंसाइनी द्वारा CRAC (रिसिप्ट) अप्रूव करवाना और समय पर पेमेंट की ट्रैकिंग।',
    iconName: 'Receipt',
    deliveryTime: {
      en: 'Within 2 Hours of Order',
      hi: 'आर्डर मिलने के 2 घंटे के भीतर'
    },
    keyHighlights: {
      en: ['Instant GeM tax invoice generation', 'Dispatch slip & delivery challan creation', 'CRAC acceptance tracking', 'Payment milestone monitoring'],
      hi: ['त्वरित GeM टैक्स इनवॉइस बनाना', 'डिस्पैच स्लिप व डिलीवरी चालान', 'CRAC अप्रूवल की लगातार ट्रैकिंग', 'पेमेंट स्टेटस का फॉलो-अप']
    },
    requiredDocuments: {
      en: ['GeM Contract / Order Copy', 'Dispatch / Courier LR / Transport details', 'Tax Invoice details & E-Way Bill', 'Bank account confirmation'],
      hi: ['GeM कॉन्ट्रैक्ट / आर्डर कॉपी', 'ट्रांसपोर्ट / कूरियर रसीद (LR)', 'टैक्स इनवॉइस एवं ई-वे बिल', 'बैंक विवरण']
    },
    processSteps: {
      en: ['Accept GeM contract within deadline', 'Generate official GeM invoice', 'Submit delivery proof & track CRAC', 'Monitor buyer payment release'],
      hi: ['समय पर GeM कॉन्ट्रैक्ट स्वीकार करना', 'आधिकारिक GeM इनवॉइस बनाना', 'डिलीवरी प्रूफ अपलोड व CRAC पाना', 'विभाग से पेमेंट भुगतान प्राप्त करना']
    }
  },
  {
    id: 9,
    slug: 'gem-direct-purchase',
    name: 'GeM Direct Purchase',
    nameHi: 'GeM डायरेक्ट परचेज (Direct Order Process)',
    category: 'gem_core',
    tagline: 'Position your products for direct government procurement up to limits',
    taglineHi: 'सरकारी विभागों से सीधे आर्डर (Direct Purchase) पाने की प्रक्रिया',
    description: 'Optimize your listings and pricing to win direct purchase orders from government buyers within the permissible financial thresholds (up to ₹25,000 / ₹5,00,000 with L1 rule).',
    descriptionHi: 'सरकारी विभागों द्वारा बिना टेंडर सीधे खरीदे जाने वाले (Direct Purchase) आर्डर पाने के लिए कैटलॉग ऑप्टिमाइजेशन और आर्डर कन्फर्मेशन सहायता।',
    iconName: 'ShoppingCart',
    deliveryTime: {
      en: '24 Hours',
      hi: '24 घंटे में'
    },
    keyHighlights: {
      en: ['Category positioning for Direct Purchase', 'Pricing strategy for threshold limits', 'Fast contract acceptance', 'Buyer communication guidance'],
      hi: ['डायरेक्ट परचेज हेतु सही कैटेगरी', 'थ्रेशोल्ड लिमिट अनुसार प्राइसिंग', 'तुरंत कॉन्ट्रैक्ट कन्फर्मेशन', 'सरकारी खरीदार से समन्वय']
    },
    requiredDocuments: {
      en: ['GeM Seller Credentials', 'Product specifications & delivery timeline', 'Bank details & GST'],
      hi: ['GeM सेलर लॉगिन', 'प्रोडक्ट स्पेसिफिकेशन व डिलीवरी समय', 'बैंक विवरण और जीएसटी']
    },
    processSteps: {
      en: ['Listing setup under direct purchase parameters', 'Notification monitoring for direct orders', 'Order processing and delivery compliance'],
      hi: ['डायरेक्ट परचेज नियमों अनुसार लिस्टिंग', 'आर्डर आने पर तुरंत सूचना व प्रक्रिया', 'इनवॉइसिंग और माल डिलीवरी']
    }
  },
  {
    id: 10,
    slug: 'l1-comparison-support',
    name: 'L 1 Comparison Support',
    nameHi: 'L-1 कम्पेरिजन सपोर्ट (न्यूनतम मूल्य तुलना)',
    category: 'gem_core',
    isPopular: true,
    tagline: 'Technical comparison sheet & price benchmarking to maintain L1 rank',
    taglineHi: 'GeM पर L1 (Lowest Bidder) बनने के लिए मूल्य व स्पेसिफिकेशन कम्पेरिजन',
    description: 'Detailed analysis of competitor prices and technical parameters to help you position as the lowest compliant bidder (L1) during government direct purchase and bidding comparisons.',
    descriptionHi: 'सरकारी विभागों द्वारा बनाई जाने वाली L1 कम्पेरिजन शीट का एनालिसिस। अपने प्रोडक्ट को न्यूनतम मूल्य (L1) रैंक पर लाने की सटीक रणनीति।',
    iconName: 'TrendingDown',
    deliveryTime: {
      en: 'Same Day (2-6 Hours)',
      hi: 'उसी दिन (2 से 6 घंटे)'
    },
    keyHighlights: {
      en: ['Live competitor price analysis', 'Specification matching matrix', 'L1 pricing recommendation', 'Custom comparison report generation'],
      hi: ['प्रतियोगियों के मूल्य का विश्लेषण', 'स्पेसिफिकेशन मैचिंग मैट्रिक्स', 'L1 बनने हेतु सही रेट का सुझाव', 'कस्टम कम्पेरिजन रिपोर्ट तैयार करना']
    },
    requiredDocuments: {
      en: ['Product category / item name', 'Target government department requirement', 'Your cost and delivery margin data'],
      hi: ['उत्पाद की कैटेगरी / नाम', 'सरकारी विभाग की आवश्यक शर्तें', 'आपकी लागत और मार्जिन विवरण']
    },
    processSteps: {
      en: ['Extract active market listings in the category', 'Benchmark parameters & prices', 'Advise strategic pricing tweaks', 'Verify L1 placement in comparison tool'],
      hi: ['कैटेगरी में मौजूद सेलर डेटा निकालना', 'रेट और स्पेसिफिकेशन कम्पेयर करना', 'सही प्राइसिंग सेट करना', 'L1 स्टेटस सुनिश्चित करना']
    }
  },
  {
    id: 11,
    slug: 'gem-tender-upload',
    name: 'GeM Tender Upload',
    nameHi: 'GeM टेंडर अपलोड (Bid Creation & Publishing)',
    category: 'tender_bidding',
    tagline: 'Upload government bids, define eligibility criteria and technical specs',
    taglineHi: 'GeM पोर्टल पर नए टेंडर व बिड तैयार कर पब्लिश करवाने में सहायता',
    description: 'Assistance for departments and institutions in drafting tender terms, formulating technical eligibility clauses, creating bid documents, and publishing bids on GeM portal.',
    descriptionHi: 'सरकारी विभागों और संस्थाओं के लिए GeM पोर्टल पर टेंडर ड्राफ्ट करना, टेक्निकल योग्यता की शर्तें बनाना और बिड पब्लिश करने में विशेषज्ञ मदद।',
    iconName: 'FileUp',
    deliveryTime: {
      en: '24 - 48 Hours',
      hi: '24 से 48 घंटे'
    },
    keyHighlights: {
      en: ['Tender Document (NIT/RFP) drafting', 'Terms & Conditions (ATC) setup', 'Consignee & quantity scheduling', 'Bid publication and corigendum support'],
      hi: ['टेंडर दस्तावेज (NIT) ड्राफ्टिंग', 'विशेष नियम व शर्तें (ATC) तैयार करना', 'कंसाइनी व मात्रा का शेड्यूलिंग', 'बिड पब्लिशिंग व शुद्धिपत्र सहायता']
    },
    requiredDocuments: {
      en: ['Item/Service Scope of Work', 'Technical Specifications required', 'Estimated Value & Delivery Timeline', 'Department Approval & Fund sanction'],
      hi: ['कार्य या सामग्री का विस्तृत विवरण', 'आवश्यक तकनीकी स्पेसिफिकेशन्स', 'अनुमानित बजट व समय सीमा', 'विभाग की अप्रूवल कॉपी']
    },
    processSteps: {
      en: ['Scope of work finalization', 'GeM bid creation workflow', 'ATC clauses addition', 'Publish and invite qualified vendors'],
      hi: ['कार्य की शर्तों को अंतिम रूप देना', 'GeM पर बिड तैयार करना', 'ATC क्लॉज जोड़ना', 'पब्लिश कर वेंडर्स को आमंत्रित करना']
    }
  },
  {
    id: 12,
    slug: 'gem-boq-tender-upload',
    name: 'GeM BOQ Tender Upload',
    nameHi: 'GeM BOQ टेंडर अपलोड (Bill of Quantities Bid)',
    category: 'tender_bidding',
    isPopular: true,
    tagline: 'Custom Bill of Quantities (BOQ) Excel sheet creation and bid upload',
    taglineHi: 'BOQ (बिल ऑफ क्वांटिटी) एक्सेल शीट बनाना और GeM पर अपलोड करना',
    description: 'Expert creation of BOQ spreadsheets, multi-item custom bill preparation, item-wise compliance mapping, and error-free uploading of BOQ-based bids on GeM.',
    descriptionHi: 'विभिन्न प्रकार की सामग्रियों के लिए BOQ (बिल ऑफ क्वांटिटीज) एक्सेल शीट तैयार करना, आइटम-वार विवरण और GeM पर बिना किसी एरर के BOQ बिड अपलोड करना।',
    iconName: 'FileSpreadsheet',
    deliveryTime: {
      en: '24 Hours',
      hi: '24 घंटे में'
    },
    keyHighlights: {
      en: ['BOQ Excel template formatting', 'Multiple item grouping & units', 'Macro / validation check compliance', 'Fast bid configuration'],
      hi: ['GeM स्वीकृत BOQ एक्सेल फॉर्मेट', 'अनेक प्रकार की सामग्रियों का ग्रुपिंग', 'एरर-फ्री डेटा वैलिडेशन', 'त्वरित बिड कॉन्फ़िगरेशन']
    },
    requiredDocuments: {
      en: ['List of all items with quantity and unit', 'Detailed technical specifications for each item', 'Estimated rate sheet', 'Delivery locations'],
      hi: ['सामग्रियों की सूची, मात्रा और यूनिट', 'प्रत्येक आइटम की तकनीकी शर्तें', 'अनुमानित दर सूची', 'डिलीवरी स्थान']
    },
    processSteps: {
      en: ['Structure standard BOQ excel sheet', 'Validate item headers & formulas', 'Upload to GeM BOQ interface', 'Verify seller participation readiness'],
      hi: ['मानक BOQ एक्सेल तैयार करना', 'फॉर्मूला व डेटा चेक करना', 'GeM BOQ पर फाइल अपलोड', 'पार्टिसिपेशन हेतु चेक करना']
    }
  },
  {
    id: 13,
    slug: 'gem-custom-bid-upload',
    name: 'GeM Custom Bid Upload',
    nameHi: 'GeM कस्टम बिड अपलोड (Custom Products / Services)',
    category: 'tender_bidding',
    tagline: 'Upload customized goods & turnkey service bids not in standard catalog',
    taglineHi: 'कस्टम सामान एवं विशेष सेवाओं के लिए कस्टम बिड अपलोड सहायता',
    description: 'When standard product or service categories do not match unique government requirements, we create and upload Custom Bids on GeM with customized evaluation criteria.',
    descriptionHi: 'जब सामान्य कैटेगरी में प्रोडक्ट उपलब्ध न हो, तब विशेष प्रोजेक्ट्स और कस्टमाइज्ड सामान के लिए GeM पर कस्टम बिड तैयार करना और अपलोड करना।',
    iconName: 'Sparkles',
    deliveryTime: {
      en: '24 - 48 Hours',
      hi: '24 से 48 घंटे'
    },
    keyHighlights: {
      en: ['Custom item parameters definition', 'Custom SLA & milestone formulation', 'Turnkey project bid creation', 'Evaluation parameter matrix'],
      hi: ['कस्टम आइटम की शर्तें तय करना', 'SLA एवं माइलस्टोन का निर्धारण', 'टर्नकी प्रोजेक्ट्स के लिए बिड', 'मूल्यांकन नियमों की रूपरेखा']
    },
    requiredDocuments: {
      en: ['Custom project specifications', 'Scope of work and deliverables', 'Payment milestones & SLA document', 'Special qualification criteria'],
      hi: ['कस्टम प्रोजेक्ट की शर्तें', 'कार्य का दायरा (Scope of Work)', 'पेमेंट माइलस्टोन व SLA डॉक्युमेंट', 'विशेष योग्यता मापदंड']
    },
    processSteps: {
      en: ['Draft custom bid document', 'Configure custom category parameters on GeM', 'Set pre-qualification filters', 'Publish custom tender'],
      hi: ['कस्टम बिड ड्राफ्ट तैयार करना', 'GeM पर कस्टम पैरामीटर्स सेट करना', 'योग्यता फिल्टर लगाना', 'कस्टम टेंडर पब्लिश करना']
    }
  },
  {
    id: 14,
    slug: 'startup-india-registration',
    name: 'Startup India Registration',
    nameHi: 'स्टार्टअप इंडिया रजिस्ट्रेशन (DPIIT Certificate)',
    category: 'business_reg',
    isPopular: true,
    tagline: 'Get DPIIT recognition, tax exemptions & priority in GeM tenders',
    taglineHi: 'DPIIT मान्यता प्राप्त करें, टैक्स छूट और GeM टेंडर में EMD व अनुभव छूट पाएं',
    description: 'Official DPIIT Startup Recognition registration. Startups get major benefits on GeM including exemption from prior experience, prior turnover criteria, and EMD fee waiver.',
    descriptionHi: 'DPIIT द्वारा स्टार्टअप इंडिया मान्यता प्रमाण पत्र। GeM टेंडर्स में पूर्व अनुभव (Experience) और पूर्व टर्नओवर में 100% छूट तथा EMD माफी का लाभ उठाएं।',
    iconName: 'Rocket',
    deliveryTime: {
      en: '3 - 7 Working Days',
      hi: '3 से 7 कार्यदिवस'
    },
    keyHighlights: {
      en: ['Official DPIIT Recognition Certificate', 'Prior Turnover Exemption on GeM', 'Prior Experience Exemption on GeM', 'EMD / Tender Fee Waiver'],
      hi: ['आधिकारिक DPIIT मान्यता सर्टिफिकेट', 'GeM टेंडर में टर्नओवर छूट', 'GeM टेंडर में अनुभव (Experience) छूट', 'EMD व टेंडर फीस से पूरी छूट']
    },
    requiredDocuments: {
      en: ['Certificate of Incorporation / Partnership Deed', 'Company PAN Card', 'Brief Pitch Deck / Business Plan with innovation note', 'Directors / Founders Aadhaar & PAN', 'Website link or product demo video'],
      hi: ['कंपनी/फर्म रजिस्ट्रेशन सर्टिफिकेट', 'कंपनी का पैन कार्ड', 'बिजनेस प्लान व इनोवेशन की जानकारी', 'डायरेक्टर्स/पार्टनर्स के आधार व पैन', 'वेबसाइट लिंक या प्रोडक्ट डेमो']
    },
    processSteps: {
      en: ['Review startup innovation criteria', 'Draft DPIIT application & justification', 'Submit on Startup India portal', 'Receive DPIIT Certificate & link to GeM'],
      hi: ['स्टार्टअप पात्रता की समीक्षा', 'DPIIT आवेदन व ड्राफ्ट तैयार करना', 'स्टार्टअप इंडिया पोर्टल पर सबमिशन', 'सर्टिफिकेट प्राप्त कर GeM से लिंक करना']
    }
  },
  {
    id: 15,
    slug: 'digital-signature-certificate-dsc',
    name: 'Digital Signature Certificate (DSC)',
    nameHi: 'डिजिटल सिग्नेचर सर्टिफिकेट (Class 3 DSC Token)',
    category: 'digital_seva',
    isPopular: true,
    tagline: 'Class 3 Signing & Encryption USB Token for GeM, e-Tendering & ITR',
    taglineHi: 'GeM, ई-टेंडरिंग, जीएसटी, इनकम टैक्स और MCA के लिए Class-3 DSC',
    description: 'Instant paperless issuance of Class 3 Digital Signature Certificate (Signing + Encryption) with secure FIPS-certified USB crypto token (ePass 2003 / ProxKey) valid for 2 or 3 years.',
    descriptionHi: 'GeM पोर्टल, ई-टेंडरिंग (CPPP/Mahatenders/IREPS), MCA, GST और इनकम टैक्स के लिए Class 3 डिजिटल सिग्नेचर (Signing + Encryption) हार्डवेयर यूएसबी टोकन के साथ।',
    iconName: 'KeyRound',
    deliveryTime: {
      en: 'Same Day / 30 Minutes',
      hi: 'मात्र 30 मिनट में अप्रूवल'
    },
    keyHighlights: {
      en: ['Class 3 Signing + Encryption (Combo)', 'Valid for 2 Years or 3 Years', 'Paperless Aadhaar OTP & Video verification', 'USB Token delivery or cloud download'],
      hi: ['Class-3 साइनिंग + एन्क्रिप्शन कॉम्बो', '2 वर्ष या 3 वर्ष की वैधता', 'पेपरलेस आधार ओटीपी व वीडियो वेरिफिकेशन', 'USB टोकन कूरियर / डाउनलोड सपोर्ट']
    },
    requiredDocuments: {
      en: ['Applicant Aadhaar Card (OTP linked)', 'Applicant PAN Card', 'Passport size Photo', 'Email ID & Active Mobile Number'],
      hi: ['आवेदक का आधार कार्ड (OTP लिंक)', 'आवेदक का पैन कार्ड', 'पासपोर्ट साइज फोटो', 'ईमेल आईडी और चालू मोबाइल नंबर']
    },
    processSteps: {
      en: ['Instant online Aadhaar e-KYC', 'Quick 15-second video recording', 'DSC approval within 30 minutes', 'Token burning & dispatch or instant install'],
      hi: ['आधार ई-केवाईसी तुरंत पूरा करना', '15 सेकंड का सरल वीडियो वेरिफिकेशन', '30 मिनट में DSC अप्रूवल', 'USB टोकन में डाउनलोड व डिलीवरी']
    }
  },
  {
    id: 16,
    slug: 'msme-registration',
    name: 'MSME Registration',
    nameHi: 'MSME / उद्यम रजिस्ट्रेशन (Udyam Certificate)',
    category: 'business_reg',
    isPopular: true,
    tagline: 'Official Udyam Registration for government subsidies, loans & GeM benefits',
    taglineHi: 'सरकारी लोन, सब्सिडी और GeM टेंडर में लाभ के लिए उद्यम रजिस्ट्रेशन',
    description: 'Get your government-recognized Udyam (MSME) Registration certificate. Essential for MSME purchase preference, payment protection (Samadhaan), and lower interest loans.',
    descriptionHi: 'भारत सरकार द्वारा मान्य एमएसएमई (उद्यम) रजिस्ट्रेशन सर्टिफिकेट। सरकारी टेंडरों में 25% खरीद वरीयता, EMD छूट और आसान बैंक लोन के लिए अनिवार्य।',
    iconName: 'BadgePercent',
    deliveryTime: {
      en: '2 - 4 Hours',
      hi: '2 से 4 घंटे में'
    },
    keyHighlights: {
      en: ['100% Free Lifetime Validity', 'Direct EMD Exemption in Bids', 'MSME 25% Purchase Preference', 'Bank Loan Subsidies & Benefits'],
      hi: ['आजीवन वैध Udyam सर्टिफिकेट', 'GeM टेंडर्स में EMD फीस से छूट', '25% सरकारी खरीद वरीयता', 'बैंक लोन में ब्याज सब्सिडी के फायदे']
    },
    requiredDocuments: {
      en: ['Proprietor / Partner / Director Aadhaar Card', 'PAN Card of Business / Person', 'Bank Account details (Account No. & IFSC)', 'Business Address & Activity details'],
      hi: ['मालिक/पार्टनर का आधार कार्ड (OTP लिंक)', 'पैन कार्ड (व्यक्तिगत या फर्म)', 'बैंक खाता विवरण (खाता नं. व IFSC)', 'व्यवसाय का नाम, पता व कार्य']
    },
    processSteps: {
      en: ['Send details on WhatsApp (9765324319)', 'Aadhaar OTP verification', 'NIC activity mapping & turnover input', 'Download & share Udyam Certificate'],
      hi: ['व्हाट्सएप पर जानकारी भेजें (9765324319)', 'आधार ओटीपी सत्यापन', 'NIC कोड व कार्य का सही चयन', 'उद्यम सर्टिफिकेट तुरंत डाउनलोड कर देना']
    }
  },
  {
    id: 17,
    slug: 'trade-mark-certificate',
    name: 'Trade Mark Certificate',
    nameHi: 'ट्रेडमार्क रजिस्ट्रेशन (Trade Mark Certificate / ™ & ®)',
    category: 'business_reg',
    isPopular: true,
    tagline: 'Protect your brand name, logo & get verified brand status on GeM',
    taglineHi: 'अपने ब्रांड नाम व लोगो को सुरक्षित करें और GeM पर वेरिफाइड स्टेटस पाएं',
    description: 'Comprehensive Trademark search, class identification, filing of TM-A application, trademark status monitoring, and final Trademark Registration Certificate for absolute brand ownership.',
    descriptionHi: 'ब्रांड नाम और लोगो का आधिकारिक ट्रेडमार्क रजिस्ट्रेशन। क्लास सर्च, TM-A फॉर्म फाइलिंग, आपत्ति समाधान और फाइनल ट्रेडमार्क सर्टिफिकेट प्राप्त करना।',
    iconName: 'Award',
    deliveryTime: {
      en: 'Same Day Filing (™ Application)',
      hi: 'उसी दिन फाइलिंग (™ नंबर जारी)'
    },
    keyHighlights: {
      en: ['Use ™ symbol immediately after filing', 'GeM Brand Approval qualification', 'Legal protection against copycats', 'All 45 Classes covered'],
      hi: ['फाइल करते ही ™ सिंबल लगाने का अधिकार', 'GeM पर ब्रांड अप्रूवल में तुरंत उपयोगी', 'ब्रांड चोरी व कॉपी से कानूनी सुरक्षा', 'सभी 45 क्लास में फाइलिंग सहायता']
    },
    requiredDocuments: {
      en: ['Brand Name / Logo (JPEG/PNG)', 'Applicant ID & Address Proof (Aadhaar & PAN)', 'MSME / Udyam Certificate (for 50% Govt fee discount)', 'Date of first use of the brand'],
      hi: ['ब्रांड का नाम / साफ लोगो', 'आवेदक का आधार व पैन कार्ड', 'उद्यम सर्टिफिकेट (सरकारी फीस में 50% छूट हेतु)', 'ब्रांड शुरू करने की तारीख (User Affidavit)']
    },
    processSteps: {
      en: ['Free Trademark search & class advice', 'Prepare power of attorney & user affidavit', 'Online filing with IP India registry', 'Instant TM Application Number receipt'],
      hi: ['मुफ्त ट्रेडमार्क सर्च व क्लास सलाह', 'दस्तावेज व एफिडेविट तैयार करना', 'IP इंडिया पोर्टल पर आधिकारिक फाइलिंग', 'तुरंत TM एप्लीकेशन नंबर रसीद पाना']
    }
  },
  {
    id: 18,
    slug: 'gst-registration-filing',
    name: 'GST Registration & Returns',
    nameHi: 'जीएसटी रजिस्ट्रेशन एवं रिटर्न फाइलिंग',
    category: 'digital_seva',
    tagline: 'New GSTIN generation, monthly GSTR-1 & GSTR-3B return compliance',
    taglineHi: 'नया जीएसटी नंबर, मासिक GSTR-1 एवं 3B रिटर्न फाइलिंग',
    description: 'Fast new GST registration for proprietorship, partnership, and companies, along with monthly/quarterly return filings, e-way bill generation, and GST notice replies.',
    descriptionHi: 'दुकान, फर्म एवं कंपनी के लिए नया जीएसटी नंबर, मासिक रिटर्न फाइलिंग, ई-वे बिल जनरेशन और नोटिस रिप्लाई की संपूर्ण सेवा।',
    iconName: 'Building2',
    deliveryTime: {
      en: '3 - 5 Working Days',
      hi: '3 से 5 कार्यदिवस'
    },
    keyHighlights: {
      en: ['New GSTIN in 3-5 days', 'Accurate monthly return filing', 'Input Tax Credit (ITC) reconciliation', 'Zero penalty assurance'],
      hi: ['3-5 दिनों में नया जीएसटी नंबर', 'सटीक रिटर्न फाइलिंग', 'ITC टैक्स क्रेडिट का मिलान', 'पेनल्टी से पूरी सुरक्षा']
    },
    requiredDocuments: {
      en: ['PAN & Aadhaar of Owner/Directors', 'Electricity bill of business place', 'Rent agreement or property proof', 'Cancelled cheque of business bank account'],
      hi: ['मालिक/डायरेक्टर का पैन व आधार', 'बिजनेस स्थल का बिजली बिल', 'किरायानामा (Rent Agreement)', 'बैंक खाते का कैंसिल चेक']
    },
    processSteps: {
      en: ['Send documents via WhatsApp', 'Application submission with Aadhaar authentication', 'Department verification follow-up', 'GST Certificate delivery'],
      hi: ['व्हाट्सएप पर दस्तावेज भेजना', 'आधार प्रमाणीकरण के साथ फाइलिंग', 'डिपार्टमेंट वेरिफिकेशन फॉलोअप', 'जीएसटी सर्टिफिकेट प्राप्त करना']
    }
  },
  {
    id: 19,
    slug: 'income-tax-return-itr',
    name: 'Income Tax Return (ITR)',
    nameHi: 'इनकम टैक्स रिटर्न (ITR फाइलिंग - GeM व लोन हेतु)',
    category: 'digital_seva',
    tagline: 'Expert ITR filing for individuals, businesses, tenders & bank loans',
    taglineHi: 'GeM प्रोफाइल, सरकारी टेंडर और बैंक लोन के लिए 3 वर्षों की ITR फाइलिंग',
    description: 'Comprehensive Income Tax filing (ITR 1/2/3/4) with maximum tax savings, refund calculation, and 3-year computation statements required for GeM tenders and business credit.',
    descriptionHi: 'व्यक्तिगत एवं व्यापारियों के लिए इनकम टैक्स रिटर्न (ITR 1,2,3,4) फाइलिंग। GeM टेंडर व बैंक लोन के लिए 3 साल का कंप्यूटेशन और ITR-V तुरंत तैयार।',
    iconName: 'Calculator',
    deliveryTime: {
      en: 'Same Day (1-3 Hours)',
      hi: 'उसी दिन (1 से 3 घंटे)'
    },
    keyHighlights: {
      en: ['ITR 1, 2, 3, 4 & 5 Filing', '3 Years ITR for GeM & Tenders', 'Maximum tax refund assistance', 'Instant ITR-V Ack generation'],
      hi: ['सभी प्रकार के ITR फॉर्म की फाइलिंग', 'GeM टेंडर हेतु 3 साल का ITR रिकॉर्ड', 'अधिकतम टैक्स रिफंड में मदद', 'तुरंत ITR-V पावती रसीद']
    },
    requiredDocuments: {
      en: ['PAN Card & Aadhaar Card', 'Bank statements / Interest certificates', 'Form 16 or Annual Sales summary', 'Investment proofs (if any)'],
      hi: ['पैन कार्ड और आधार कार्ड', 'बैंक स्टेटमेंट / ब्याज विवरण', 'फॉर्म 16 या वार्षिक सेल विवरण', 'बचत/निवेश का प्रमाण']
    },
    processSteps: {
      en: ['Review income and deductions', 'Compute tax and optimize refunds', 'E-file on Income Tax portal', 'E-verify with OTP and share ITR-V'],
      hi: ['आय और टैक्स कटौती की गणना', 'टैक्स सेविंग और रिफंड कैलकुलेशन', 'इनकम टैक्स पोर्टल पर ई-फाइलिंग', 'ओटीपी से ई-वेरीफाई कर रसीद देना']
    }
  },
  {
    id: 20,
    slug: 'fssai-food-license',
    name: 'FSSAI Food License',
    nameHi: 'FSSAI फ़ूड लाइसेंस (खाद्य सुरक्षा पंजीकरण)',
    category: 'business_reg',
    tagline: 'Basic, State & Central food business registration & FoSCoS compliance',
    taglineHi: 'होटल, रेस्टोरेंट, किराना व फ़ूड मैन्युफैक्चरिंग के लिए FSSAI लाइसेंस',
    description: 'Mandatory FSSAI Food Safety license registration for retailers, wholesalers, manufacturers, canteens, and GeM food supply tender participants.',
    descriptionHi: 'खाद्य सामग्री के व्यापारियों, होटल, डेयरी, किराना और GeM फ़ूड सप्लाई टेंडर्स के लिए FSSAI (FoSCoS) फ़ूड लाइसेंस और रजिस्ट्रेशन सर्टिफिकेट।',
    iconName: 'Utensils',
    deliveryTime: {
      en: '24 - 48 Hours (Basic)',
      hi: '24 से 48 घंटे (बेसिक)'
    },
    keyHighlights: {
      en: ['1 to 5 Years validity options', 'Basic, State & Central License', 'GeM Food Category requirement', '100% legal compliance'],
      hi: ['1 से 5 साल की वैधता विकल्प', 'बेसिक, स्टेट एवं सेंट्रल लाइसेंस', 'GeM फ़ूड टेंडर्स में अनिवार्य', '100% कानूनी सुरक्षा']
    },
    requiredDocuments: {
      en: ['Applicant Photo & ID Proof', 'Business Address Proof / Rent Agreement', 'List of Food Products sold/made', 'Food safety declaration'],
      hi: ['आवेदक की फोटो व आधार कार्ड', 'दुकान का बिजली बिल/किरायानामा', 'खाद्य उत्पादों की सूची', 'घोषणा पत्र']
    },
    processSteps: {
      en: ['Document verification', 'FoSCoS portal application', 'Government scrutiny tracking', 'Download official FSSAI Certificate'],
      hi: ['दस्तावेज सत्यापन', 'FoSCoS पोर्टल पर आवेदन', 'डिपार्टमेंट अप्रूवल ट्रैकिंग', 'FSSAI सर्टिफिकेट डाउनलोड करना']
    }
  }
];

export const FAQ_DATA = [
  {
    q: 'GeM पोर्टल पर सेलर रजिस्ट्रेशन कराने के लिए कौन-से जरूरी दस्तावेज चाहिए?',
    qEn: 'What documents are required for GeM Seller Registration?',
    a: 'GeM सेलर रजिस्ट्रेशन के लिए अधिकृत व्यक्ति का आधार कार्ड (OTP से जुड़ा मोबाइल), पैन कार्ड, जीएसटी रजिस्ट्रेशन सर्टिफिकेट (यदि लागू हो), बैंक का कैंसिल चेक या पासबुक, और पिछले 3 साल का ITR विवरण आवश्यक होता है। हमारे व्हाट्सएप नंबर 9765324319 पर संपर्क कर आप तुरंत रजिस्ट्रेशन शुरू करवा सकते हैं।',
    aEn: 'For GeM registration, you need the Authorized Person’s Aadhaar (mobile linked), Business PAN Card, GST Certificate, Cancelled Cheque/Bank details, and recent ITR data. You can send these directly on WhatsApp 9765324319 to begin.'
  },
  {
    q: 'GeM टेंडर में बिडिंग (Bidding) और BOQ अपलोड कैसे किया जाता है?',
    qEn: 'How is GeM Tender Bidding & BOQ Upload executed?',
    a: 'GeM टेंडर में भाग लेने के लिए सबसे पहले टेक्निकल कम्प्लायंस शीट, EMD छूट के लिए MSME/स्टार्टअप सर्टिफिकेट, और DSC (डिजिटल सिग्नेचर) से बिड डॉक्यूमेंट्स तैयार किए जाते हैं। BOQ टेंडर्स में हम मानक एक्सेल शीट बनाकर सही दरों के साथ सबमिट करते हैं ताकि आपकी बिड रिजेक्ट न हो।',
    aEn: 'We analyze the tender criteria, draft technical compliance sheets, attach MSME/Startup EMD exemption, prepare standard BOQ Excel sheets, and electronically sign the bid with Class 3 DSC before the deadline.'
  },
  {
    q: 'GeM पर OEM वेंडर असेसमेंट (QCI) और ब्रांड अप्रूवल में क्या सहायता मिलेगी?',
    qEn: 'What support is provided for OEM Vendor Assessment & Brand Approval on GeM?',
    a: 'यदि आप उत्पाद निर्माता (Manufacturer) हैं, तो हम QCI वेंडर असेसमेंट फॉर्म भरने, फैक्ट्री इंस्पेक्शन डॉक्युमेंट्स तैयार करने, अथवा MSME/BIS के आधार पर असेसमेंट से छूट (Exemption) दिलाने में पूरी मदद करते हैं। साथ ही आपके ब्रांड/ट्रेडमार्क को GeM पर अप्रूव करवाते हैं।',
    aEn: 'For manufacturers, we assist in QCI vendor assessment filing, desktop audit documents, inspection guidance, or securing assessment exemption via MSME/BIS, along with complete Brand/Trademark listing on GeM.'
  },
  {
    q: 'स्टार्टअप इंडिया और MSME रजिस्ट्रेशन से GeM टेंडर में क्या फायदे मिलते हैं?',
    qEn: 'What benefits do Startup India & MSME registrations give on GeM tenders?',
    a: 'स्टार्टअप इंडिया और MSME (उद्यम) रजिस्टर्ड विक्रेताओं को GeM टेंडर्स में EMD (बयाना राशि) नहीं देनी पड़ती, और उन्हें पूर्व टर्नओवर व पूर्व अनुभव (Prior Experience/Turnover) की शर्त से 100% छूट मिलती है। इससे नए विक्रेता भी बड़े सरकारी टेंडर जीत सकते हैं।',
    aEn: 'MSME and Startup India recognized sellers receive complete exemption from EMD fees and prior turnover/experience criteria in GeM tenders, making it easy to compete for high-value government bids.'
  },
  {
    q: 'Gpp Digital Seva से व्हाट्सएप पर काम कैसे शुरू करें?',
    qEn: 'How to start working with Gpp Digital Seva via WhatsApp?',
    a: 'यह बेहद आसान है! पोर्टल पर किसी भी सेवा के नीचे दिए गए "WhatsApp पर आर्डर करें" बटन पर क्लिक करें या सीधे 9765324319 पर "Hi" लिखकर भेजें। हमारी टीम आपसे आवश्यक दस्तावेज लेगी और निर्धारित समय में आपका काम पूरा करके व्हाट्सएप पर अपडेट देगी।',
    aEn: 'Simply click the "Book on WhatsApp" button on any service or message directly to +91 9765324319. Our team will collect the documents and process your request with fast turnaround and continuous updates.'
  }
];

export const TRUST_STATS = [
  { value: '17+', label: 'GeM & टेंडर सेवाएं', labelEn: 'GeM & Tender Services' },
  { value: '100%', label: 'सटीक डॉक्यूमेंटेशन', labelEn: 'Accurate Documentation' },
  { value: '24x7', label: 'व्हाट्सएप सपोर्ट', labelEn: 'WhatsApp Support' },
  { value: '9765324319', label: 'सीधा संपर्क नंबर', labelEn: 'Direct Contact Number' }
];
