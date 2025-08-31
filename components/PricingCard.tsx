import React from 'react';
import { Page } from '../types';
import UsersIcon from './icons/UsersIcon';
import UsersThreeIcon from './icons/UsersThreeIcon';

interface PricingCardProps {
  type: 'Families' | 'Providers';
  onNavigate: (page: Page) => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ type, onNavigate }) => {
  const details = {
    Families: {
      icon: <UsersIcon />,
      title: 'For Families',
      description: "Access a network of trusted care providers with flexible subscription options to meet your family's needs.",
      buttonText: 'View Plans',
      action: () => onNavigate(Page.ViewPlans),
    },
    Providers: {
      icon: <UsersThreeIcon />,
      title: 'For Providers',
      description: 'Connect with families seeking care and manage your schedule and earnings with our provider platform.',
      buttonText: 'Sign Up',
      action: () => onNavigate(Page.SignUp),
    },
  };

  const { icon, title, description, buttonText, action } = details[type];

  return (
    <div className="flex flex-1 flex-col gap-6 rounded-lg border border-stone-200 bg-white p-8 items-start text-left hover:border-amber-400 transform hover:-translate-y-1 transition-all duration-300">
      <div className="text-[#f2a60d]">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-stone-800 text-2xl font-bold leading-tight">{title}</h3>
        <p className="text-stone-600 text-base font-normal leading-relaxed">{description}</p>
      </div>
      <button 
        onClick={action}
        className="mt-4 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-11 px-6 bg-[#f2a60d] text-stone-900 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors"
      >
        <span className="truncate">{buttonText}</span>
      </button>
    </div>
  );
};

export default PricingCard;
