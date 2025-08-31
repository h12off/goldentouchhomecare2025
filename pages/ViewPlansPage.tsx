import React from 'react';
import { Page } from '../types';

interface ViewPlansPageProps {
  onNavigate: (page: Page) => void;
}

const familyPlan = {
    name: "Family Subscription",
    price: "$24.95",
    period: "/month",
    features: [
        "Unlimited service bookings",
        "24/7 customer support",
        "Background-checked providers",
        "Real-time messaging",
    ],
    primary: true,
}

const ViewPlansPage: React.FC<ViewPlansPageProps> = ({ onNavigate }) => {

    const handleSubscribe = (planName: string) => {
        alert(`Thank you for subscribing to the ${planName}! This feature is coming soon.`);
    };

  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-4">Our Plan for Families</h1>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto">Find the perfect care with a simple, all-inclusive plan. Get full access to our network of trusted and vetted providers.</p>
        </div>
        
        <div className="max-w-lg mx-auto">
            <div className={`flex flex-col rounded-lg border border-[#f2a60d] border-2 bg-white shadow-lg`}>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-stone-800">{familyPlan.name}</h2>
                    <div className="mt-4">
                        <span className="text-4xl font-extrabold text-stone-900">{familyPlan.price}</span>
                        <span className="text-lg font-medium text-stone-500">{familyPlan.period}</span>
                    </div>
                </div>
                <div className="p-8 bg-stone-50/50 flex-grow">
                    <ul className="space-y-4">
                        {familyPlan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-stone-600">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-8">
                    <button onClick={() => handleSubscribe(familyPlan.name)} className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold transition-colors text-stone-900 bg-[#f2a60d] hover:bg-amber-500`}>
                        Start Your Subscription
                    </button>
                    <p className="text-center text-sm text-stone-500 mt-4">* Service fees paid directly to providers</p>
                </div>
            </div>
        </div>

        <div className="text-center mt-12">
            <p className="text-stone-600">Need help deciding? <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(Page.Contact)}} className="font-medium text-[#f2a60d] hover:underline">Contact Us</a></p>
        </div>
      </div>
    </div>
  );
};

export default ViewPlansPage;
