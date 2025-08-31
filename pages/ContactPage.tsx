import React, { useState, useEffect } from 'react';

interface ContactPageProps {
  bookingInfo?: { service: string } | null;
}

const ContactPage: React.FC<ContactPageProps> = ({ bookingInfo }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (bookingInfo?.service) {
            setFormData(prev => ({
                ...prev,
                subject: `Booking Inquiry: ${bookingInfo.service}`,
                message: `I would like to inquire about booking the "${bookingInfo.service}".\n\nPlease provide more information regarding availability and pricing.\n\nThank you!`
            }));
        }
    }, [bookingInfo]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        setIsSubmitted(true);
        // Here you would typically send the data to a server
    };

  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-4">Get In Touch</h1>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto">We'd love to hear from you! Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border border-stone-200">
            {isSubmitted ? (
                 <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-stone-800 mb-2">Thank you!</h2>
                    <p className="text-stone-600">Your message has been sent successfully. We will get back to you shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Full Name</label>
                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                            <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-stone-700 mb-2">Subject</label>
                        <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                        <textarea name="message" id="message" rows={5} required value={formData.message} onChange={handleChange} className="block w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-base text-stone-900 placeholder-stone-400 focus:border-[#f2a60d] focus:outline-none focus:ring-2 focus:ring-[#f2a60d]/50 transition-colors"></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-bold text-stone-900 bg-[#f2a60d] hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f2a60d] transition-colors">
                            Send Message
                        </button>
                    </div>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;