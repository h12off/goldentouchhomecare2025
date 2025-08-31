
import React from 'react';
import { Page } from '../types';
import FacebookIcon from './icons/FacebookIcon';
import InstagramIcon from './icons/InstagramIcon';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const navLinks = [
    { page: Page.About, label: 'About Us' },
    { page: Page.Services, label: 'Services' },
    { page: Page.Pricing, label: 'Pricing' },
    { page: Page.Contact, label: 'Contact' },
  ];

  return (
    <footer className="bg-stone-100 border-t border-stone-200">
      <div className="container mx-auto px-10 py-12">
        <div className="flex flex-col gap-8 items-center">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {navLinks.map(link => (
              <a 
                key={link.page} 
                className="text-stone-600 hover:text-[#f2a60d] text-base font-medium leading-normal transition-colors cursor-pointer"
                onClick={(e) => { e.preventDefault(); onNavigate(link.page); }}
                href="#"
              >
                {link.label}
              </a>
            ))}
            <a 
              className="text-stone-600 hover:text-[#f2a60d] text-base font-medium leading-normal transition-colors cursor-pointer" 
              href="#"
              onClick={(e) => { e.preventDefault(); onNavigate(Page.Terms); }}
            >
              Terms of Service
            </a>
            <a 
              className="text-stone-600 hover:text-[#f2a60d] text-base font-medium leading-normal transition-colors cursor-pointer" 
              href="#"
              onClick={(e) => { e.preventDefault(); onNavigate(Page.Privacy); }}
            >
              Privacy Policy
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a className="text-stone-500 hover:text-[#f2a60d] transition-colors" href="#">
              <FacebookIcon />
            </a>
            <a className="text-stone-500 hover:text-[#f2a60d] transition-colors" href="#">
              <InstagramIcon />
            </a>
          </div>
          <div className="text-center">
            <p className="text-stone-500 text-base font-normal leading-normal">© 2024 Golden Touch Home Care. All rights reserved.</p>
            <p className="text-stone-500 text-sm font-normal leading-normal mt-1">Developed by Achdouz Company LLC</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;