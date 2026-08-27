export type ServiceCategory = 
  | 'all'
  | 'gem_core'
  | 'tender_bidding'
  | 'business_reg'
  | 'digital_seva';

export type Language = 'hi' | 'en';

export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  nameHi: string;
  category: ServiceCategory;
  tagline: string;
  taglineHi: string;
  description: string;
  descriptionHi: string;
  iconName: string;
  isPopular?: boolean;
  isNew?: boolean;
  requiredDocuments: {
    en: string[];
    hi: string[];
  };
  processSteps: {
    en: string[];
    hi: string[];
  };
  deliveryTime: {
    en: string;
    hi: string;
  };
  keyHighlights: {
    en: string[];
    hi: string[];
  };
}

export interface InquiryFormData {
  name: string;
  businessName: string;
  phone: string;
  city: string;
  serviceId: number | null;
  selectedServices: number[];
  urgency: 'normal' | 'urgent' | 'immediate';
  message: string;
}
