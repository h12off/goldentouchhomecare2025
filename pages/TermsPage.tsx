import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-6 text-center">Terms of Service</h1>
        <div className="prose lg:prose-xl text-stone-600 mx-auto space-y-6">
          <p>
            Welcome to Golden Touch Home Care. These terms and conditions outline the rules and regulations for the use of our website and services. By accessing this website, we assume you accept these terms and conditions. Do not continue to use Golden Touch Home Care if you do not agree to all of the terms and conditions stated on this page.
          </p>
          
          <h2 className="text-2xl font-bold text-stone-800 pt-6">1. Introduction</h2>
          <p>
            The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: "Client", "You" and "Your" refers to you, the person log on this website and compliant to the Company’s terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers to our Company. "Party", "Parties", or "Us", refers to both the Client and ourselves.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">2. Services</h2>
          <p>
            Golden Touch Home Care provides a platform to connect families seeking in-home care services with independent care providers. We facilitate the connection but are not the employer of the care providers. The providers are independent contractors. We conduct background checks and verify credentials, but the ultimate responsibility for selecting and hiring a provider rests with the family.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">3. User Accounts</h2>
          <p>
            When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service. You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">4. Limitation of Liability</h2>
          <p>
            In no event shall Golden Touch Home Care, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">5. Changes to Terms</h2>
          <p>
            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
          </p>

          <p className="pt-8 text-sm text-stone-500">Last updated: {new Date().toLocaleDateString()}</p>

        </div>
      </div>
    </div>
  );
};

export default TermsPage;