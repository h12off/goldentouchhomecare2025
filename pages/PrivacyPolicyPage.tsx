import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-6 text-center">Privacy Policy</h1>
        <div className="prose lg:prose-xl text-stone-600 mx-auto space-y-6">
          <p>
            Your privacy is important to us. It is Golden Touch Home Care's policy to respect your privacy regarding any information we may collect from you across our website. We are committed to protecting your personal information and your right to privacy.
          </p>
          
          <h2 className="text-2xl font-bold text-stone-800 pt-6">1. Information We Collect</h2>
          <p>
            We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website or otherwise when you contact us. The personal information that we collect depends on the context of your interactions with us and the website, the choices you make and the products and features you use.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">2. How We Use Your Information</h2>
          <p>
            We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. These purposes include: to facilitate account creation, to post testimonials, to manage user accounts, and to send administrative information to you.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">3. Will Your Information Be Shared?</h2>
          <p>
            We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We may process or share your data that we hold based on the following legal basis: Consent, Legitimate Interests, Performance of a Contract, Legal Obligations.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 pt-6">4. Data Security</h2>
          <p>
            We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
          </p>
          
          <h2 className="text-2xl font-bold text-stone-800 pt-6">5. Policy Updates</h2>
          <p>
            We may update this privacy notice from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy notice frequently to be informed of how we are protecting your information.
          </p>

          <p className="pt-8 text-sm text-stone-500">Last updated: {new Date().toLocaleDateString()}</p>

        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;