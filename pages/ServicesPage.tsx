import React from 'react';
import ServiceCard from '../components/ServiceCard';

interface ServicesPageProps {
  onBookService: (serviceTitle: string) => void;
}

const services = [
    {
        title: "Caregiver Services",
        description: "Compassionate care for seniors and individuals needing assistance with daily living activities.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-nvYwo79Jcoj7hBUj-f9gyo8BLtsEvcgQO5J3_HS90HjDZkM_DQAq37oluJ-uFQnyKPyI8rCdd-ObykzQnoGxjiVKdmOAC9BdWv0CVj42gfugqYqfvVGQR5u4Le8QAkmfpTWhd_K_cmyc4iGZFhBohxWTsqkKweA838-EWxzUjqzK7gfmdW0uq1jvvz4vn5isiix2h3WgFqo9O5zdo6S4Lh-t7_m5zdD1Vqml5yZq2ERprnu_dLzq0QGiBGRqJ2vo7dOxgez0QyY"
    },
    {
        title: "Housekeeping Services",
        description: "Professional cleaning and organization services to maintain a clean and comfortable home environment.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnu-OkxAAR8HpMvS7IbaUv9iTa7a75BAWnQodtEsc20dGprMk8a5mtqlDkGPL0o9cH8t_hnh6u7VzL0enGKDYnM3kEFmTlrDum43XqWNC2eyH0U98a6TFbOxRKtHCWrAwa1-Wcwe7HCejFLTRBNqSLRJ7_U0ua3zXBEKDtMqFhoJF0Nj2Q4AT6DiFIWoZ5S5vKiH218yib8Uj9PqZHjwl_24-pUJG_yzb9Mgnk4udcXQ-fQfrMQo2Z7SidFQXTZyAh9hFUm9FduM8"
    },
    {
        title: "Childcare Services",
        description: "Experienced and nurturing childcare providers for infants, toddlers, and older children.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu6Q0XrhjdXxpBOIhThIRHABw20SgmG-KNK9gJzZYQU6YsXAq91VXMeSiaYkjbZhhgI2eTk6ALCiXCE7z0m-S0f4Oe4YJcSiHRkqxtVGNNWXRs7u3WaQWXYmAST2_gogetrdz917wZ0EweoPLFaNOLZSH5wamtRVq2N3JaNmWUyVVxx6EiX2jwza9H9WcuW5uhHEYMqbs4-sGIr7A6EoGV3IkPvRGlB5qeTaoPXveO_VxayLZDSe6M86yxwMVgZ1VdcmuTwKPaxDc"
    },
    {
        title: "House Sitting Services",
        description: "Reliable house sitters to ensure the safety and security of your home while you're away.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvYvaSqX3dGbWCK7_HlNaOzLbTEUWKQDo9CT_Umia18gqj1jAYkwd_EyTzQ7n-SeH5LIbb598SRmOzCXwrl0k7RYN0vHp1g8yVZenOU-kGuyk1XXz7RXcOKhD9xVvhrno3z3xTXtmoXtLI6BL5e_valBM47cTPpQeunyMVLmoBv7WiNtyh1SCZ4gFPoyqUrC2GKxjhueR-lPk-p1vju3H4-vvC8mFRQjerVWahzCNTsye1RAetrWnQFFjJmbU99UHLDDOIu32hEGU"
    },
    {
        title: "Pet Sitting Services",
        description: "Loving and responsible pet sitters to care for your furry, scaly, or feathered friends.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZnj8Erph07h4JANjRdaKNRLMxhA-DcyVVQTPR0MCa2y__OqyfkZmAQrxpMZqCCvOnmyqK6_lwsPp_p8hXdk6DSSAZ51tqNbiwEWFByRNVY3PWIYVUBWnRF1bCqzrdImC4wieXKT_q6iXfuhmZNgOJpFMeWkbQZZMJx35SFfbvG9RgxKVAElRQO4YJ1e8eY9POpKl_dt9k405RqhbkMOmoGxYbuaaUIPmubN167tIU09YD2DpABs5S_oLddFQxhURQmu_QfDIaAuU"
    },
    {
        title: "Special Needs Care",
        description: "Specialized care for individuals with unique physical, developmental, or medical needs.",
        imageUrl: "https://images.unsplash.com/photo-1599059813005-7282a3633ec6?q=80&w=2070&auto=format&fit=crop"
    }
];

const ServicesPage: React.FC<ServicesPageProps> = ({ onBookService }) => {
  return (
    <div className="px-4 sm:px-10 py-12 lg:py-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-4">Our Care Services</h1>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto">We offer a comprehensive range of services to meet the diverse needs of your family. Every provider is vetted to ensure the highest standard of care.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} onBookNow={onBookService} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
