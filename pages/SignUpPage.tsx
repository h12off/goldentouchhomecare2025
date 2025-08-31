import React, { useState } from 'react';
import { Page } from '../types';

interface SignUpPageProps {
  onNavigate: (page: Page) => void;
}

const servicesOffered = [
    "Caregiver Services",
    "Housekeeping Services",
    "Childcare Services",
    "House Sitting Services",
    "Pet Sitting Services",
    "Special Needs Care",
];

const SignUpPage: React.FC<SignUpPageProps> = ({ onNavigate }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        services: [] as string[],
        bio: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleServiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;
        setFormData(prev => {
            if (checked) {
                return { ...prev, services: [...prev.services, value] };
            } else {
                return { ...prev, services: prev.services.filter(s => s !== value) };
            }
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setErrors({ password: 'Passwords do not match.' });
            return;
        }
        setErrors({ password: '' });
        console.log('Provider Sign Up:', formData);
        setIsSubmitted(true);
    };

    return (
        <div className="px-4 sm:px-10 py-12 lg:py-24 bg-stone-50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-4">Become a Provider</h1>
                    <p className="text-lg text-stone-600 max-w-3xl mx-auto">Join our community of trusted care providers. Create your profile and start connecting with families.</p>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border border-stone-200 mb-8">
                     <h2 className="text-2xl font-bold text-stone-800 text-center">Provider Plan</h2>
                        <div className="mt-4 text-center">
                            <span className="text-4xl font-extrabold text-stone-900">$19.99</span>
                            <span className="text-lg font-medium text-stone-500">/month</span>
                        </div>
                    <div className="mt-8">
                        <ul className="space-y-4">
                           <li className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className="text-stone-600">Professional profile listing</span>
                            </li>
                             <li className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className="text-stone-600">Access to client bookings</span>
                            </li>
                             <li className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className="text-stone-600">Secure payment processing</span>
                            </li>
                             <li className="flex items-start">
                                <svg className="flex-shrink-0 h-6 w-6 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                <span className="text-stone-600">Platform support & tools</span>
                            </li>
                        </ul>
                    </div>
                     <p className="text-center text-sm text-stone-500 mt-6">* Keep 100% of your service earnings</p>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border border-stone-200">
                    {isSubmitted ? (
                        <div className="text-center py-12">
                            <h2 className="text-2xl font-bold text-stone-800 mb-2">Welcome Aboard!</h2>
                            <p className="text-stone-600 mb-6">Your registration is complete. We're excited to have you. We'll review your profile and be in touch soon.</p>
                            <button onClick={() => onNavigate(Page.Home)} className="flex mx-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-11 px-6 bg-[#f2a60d] text-stone-900 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors">
                                Back to Home
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                             <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="fullName" className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                                    <input type="text" name="fullName" id="fullName" required value={formData.fullName} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                                    <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                                </div>
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-stone-700 mb-2">Password</label>
                                    <input type="password" name="password" id="password" required value={formData.password} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                                </div>
                                 <div>
                                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-stone-700 mb-2">Confirm Password</label>
                                    <input type="password" name="confirmPassword" id="confirmPassword" required value={formData.confirmPassword} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                                    {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Services You Offer</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {servicesOffered.map(service => (
                                        <label key={service} className="flex items-center space-x-3 text-sm text-stone-600 font-medium">
                                            <input type="checkbox" value={service} onChange={handleServiceChange} className="h-5 w-5 rounded border-stone-400 text-[#f2a60d] focus:ring-[#f2a60d] focus:ring-offset-0 focus:ring-2" />
                                            <span>{service}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <label htmlFor="bio" className="block text-sm font-medium text-stone-700 mb-2">About You</label>
                                <textarea name="bio" id="bio" rows={4} required value={formData.bio} onChange={handleChange} placeholder="Tell families a little about yourself, your experience, and why you're a great care provider." className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors"></textarea>
                            </div>

                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-stone-900 bg-[#f2a60d] hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f2a60d] transition-colors">
                                    Become a Provider
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;