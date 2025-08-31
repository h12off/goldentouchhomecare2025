import React from 'react';
import { Page } from '../types';
import PricingCard from '../components/PricingCard';

interface PricingPageProps {
  onNavigate: (page: Page) => void;
}

const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto">Choose the plan that's right for you. No hidden fees, cancel anytime.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PricingCard type="Families" onNavigate={onNavigate} />
          <PricingCard type="Providers" onNavigate={onNavigate} />
        </div>

        <div className="mt-12 bg-stone-100 p-8 rounded-lg border border-stone-200">
            <h2 className="text-2xl font-bold text-stone-800 text-center mb-6">Subscription Details</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <h3 className="font-bold text-stone-700 mb-2">For Families</h3>
                    <p className="text-stone-600">Our family plans grant you full access to our network of providers. Post jobs, view profiles, and conduct interviews to find the perfect match for your needs.</p>
                </div>
                <div>
                    <h3 className="font-bold text-stone-700 mb-2">For Providers</h3>
                    <p className="text-stone-600">Our provider platform is free to join. Create your profile, set your rates and availability, and connect with families looking for your skills.</p>
                </div>
                 <div>
                    <h3 className="font-bold text-stone-700 mb-2">Our Guarantee</h3>
                    <p className="text-stone-600">We are committed to your satisfaction. All services are backed by our happiness guarantee and 24/7 support.</p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default PricingPage;
