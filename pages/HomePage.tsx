import React from 'react';
import { Page } from '../types';
import ServiceCard from '../components/ServiceCard';
import PricingCard from '../components/PricingCard';

interface HomePageProps {
  onNavigate: (page: Page) => void;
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
];

const HomePage: React.FC<HomePageProps> = ({ onNavigate, onBookService }) => {

  return (
    <div className="py-12 lg:py-24">
      <div className="layout-content-container flex flex-col max-w-7xl mx-auto px-4 sm:px-10 flex-1 gap-16 lg:gap-24">
        <div className="@container">
          <div className="min-h-[520px] flex flex-col gap-8 bg-cover bg-center bg-no-repeat rounded-2xl items-center justify-center p-8 text-center shadow-lg" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCkUeGnKkmJcT4C-OIXSOSiGyV4YXKZFGSZU_aq6IkzTyHaB3V227Nqvws-ajvaZPwZ4Xb-S-s7y-pwtMWy_bk_qnwx7Io3-VC9BecpaIcR3pk9Hm4tv5zvLlwgOKC_Bm4GcoCWVQpCma9fMw7JbwnghKk1O1q1EkxF4ZYlT8C9AGtaio0OzSOAmdqQf5AD8XKJCEJqgNBgs_5SiLka3zsk8dxt5GKxZ5R-ir1h5aj_YPxPhx3jy4ONVeorxS55TjFIimL9SKQQQU8")' }}>
            <div className="flex flex-col gap-4 max-w-3xl">
              <h1 className="text-white text-4xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl md:text-6xl">Trusted Home Care Services</h1>
              <p className="text-white/90 text-lg font-normal leading-relaxed md:text-xl">Connecting families with trusted, professional care providers for personalized in-home care.</p>
            </div>
            <div className="flex-wrap gap-4 flex justify-center">
              <button onClick={() => onNavigate(Page.ViewPlans)} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-[#f2a60d] text-stone-900 text-lg font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors shadow-md">
                <span className="truncate">Find Care Now</span>
              </button>
              <button onClick={() => onNavigate(Page.SignUp)} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-white/90 text-stone-800 text-lg font-bold leading-normal tracking-[0.015em] hover:bg-white transition-colors shadow-md">
                <span className="truncate">Become a Provider</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center justify-center gap-4 rounded-lg p-6 bg-stone-100/80 border border-stone-200">
            <p className="text-stone-800 text-lg font-semibold leading-normal text-center">Background Checked</p>
          </div>
          <div className="flex items-center justify-center gap-4 rounded-lg p-6 bg-stone-100/80 border border-stone-200">
            <p className="text-stone-800 text-lg font-semibold leading-normal text-center">Insured & Bonded</p>
          </div>
          <div className="flex items-center justify-center gap-4 rounded-lg p-6 bg-stone-100/80 border border-stone-200">
            <p className="text-stone-800 text-lg font-semibold leading-normal text-center">5-Star Rated</p>
          </div>
          <div className="flex items-center justify-center gap-4 rounded-lg p-6 bg-stone-100/80 border border-stone-200">
            <p className="text-stone-800 text-lg font-semibold leading-normal text-center">500+ Trusted Providers</p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-stone-800 text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] text-center">Our Care Services</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
            {services.map((service, index) => ( 
                <ServiceCard key={index} {...service} onBookNow={onBookService} />
            ))}
          </div>
          <div className="text-center">
            <button onClick={() => onNavigate(Page.Services)} className="flex mx-auto min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-6 bg-[#f2a60d] text-stone-900 text-lg font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors shadow-md">
                View All Services
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-stone-800 text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.015em] text-center">Simple, Transparent Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PricingCard type="Families" onNavigate={onNavigate} />
            <PricingCard type="Providers" onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
