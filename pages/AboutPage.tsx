import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-6 text-center">About Golden Touch Home Care</h1>
        <div className="prose lg:prose-xl text-stone-600 mx-auto">
            <p className="lead text-xl text-center mb-10">
                We are dedicated to providing compassionate, reliable, and high-quality in-home care to families. Our mission is to enrich the lives of our clients and give peace of mind to their loved ones.
            </p>
            <img 
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop" 
                alt="Caregiver with elderly person" 
                className="rounded-lg shadow-lg mb-10 w-full"
            />
            <h2 className="text-3xl font-bold text-stone-800 mt-12 mb-4">Our Story</h2>
            <p>
                Founded in 2015, Golden Touch Home Care was born from a personal experience of searching for trustworthy care for a family member. We discovered a need for a more personalized, transparent, and accessible way for families to connect with professional caregivers. We built this platform to be the solution we were looking for: a community built on trust, respect, and a genuine desire to help.
            </p>
            <h2 className="text-3xl font-bold text-stone-800 mt-12 mb-4">Our Values</h2>
            <ul className="list-disc pl-5 space-y-2">
                <li><strong>Compassion:</strong> We approach every interaction with empathy and kindness.</li>
                <li><strong>Trust:</strong> We ensure all our providers are background-checked, insured, and highly-vetted.</li>
                <li><strong>Excellence:</strong> We strive to exceed expectations in every aspect of our service.</li>
                <li><strong>Community:</strong> We believe in building strong relationships between families and caregivers.</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
