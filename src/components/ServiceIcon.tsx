import React from 'react';
import {
  UserCheck,
  ShieldCheck,
  Tag,
  Factory,
  UploadCloud,
  Layers,
  Gavel,
  Receipt,
  ShoppingCart,
  TrendingDown,
  FileUp,
  FileSpreadsheet,
  Sparkles,
  Rocket,
  KeyRound,
  BadgePercent,
  Award,
  Building2,
  Calculator,
  Utensils,
  FileText,
  FileBadge
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'UserCheck':
      return <UserCheck className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Tag':
      return <Tag className={className} />;
    case 'Factory':
      return <Factory className={className} />;
    case 'UploadCloud':
      return <UploadCloud className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Gavel':
      return <Gavel className={className} />;
    case 'Receipt':
      return <Receipt className={className} />;
    case 'ShoppingCart':
      return <ShoppingCart className={className} />;
    case 'TrendingDown':
      return <TrendingDown className={className} />;
    case 'FileUp':
      return <FileUp className={className} />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Rocket':
      return <Rocket className={className} />;
    case 'KeyRound':
      return <KeyRound className={className} />;
    case 'BadgePercent':
      return <BadgePercent className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'FileBadge':
      return <FileBadge className={className} />;
    default:
      return <FileText className={className} />;
  }
};
