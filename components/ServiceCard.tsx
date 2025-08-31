import React from 'react';

interface ServiceCardProps {
  imageUrl: string;
  title: string;
  description: string;
  onBookNow: (title: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ imageUrl, title, description, onBookNow }) => {
  return (
    <div className="flex flex-col gap-4 rounded-lg overflow-hidden border border-stone-200 shadow-sm bg-white hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
      <div 
        className="w-full h-56 bg-center bg-no-repeat bg-cover" 
        style={{ backgroundImage: `url("${imageUrl}")` }}
      ></div>
      <div className="p-6 flex flex-col gap-3">
        <h3 className="text-stone-800 text-xl font-bold leading-tight">{title}</h3>
        <p className="text-stone-600 text-base font-normal leading-relaxed flex-grow">{description}</p>
        <button 
          onClick={() => onBookNow(title)}
          className="mt-2 flex self-start min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-10 px-5 bg-[#f2a60d] text-stone-900 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors"
        >
          <span className="truncate">Book Now</span>
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
