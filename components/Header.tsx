import React from 'react';
import { Page } from '../types';
import StarIcon from './icons/StarIcon';
import MenuIcon from './icons/MenuIcon';
import XIcon from './icons/XIcon';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, isMenuOpen, setIsMenuOpen }) => {
  const navLinks = [
    { page: Page.About, label: 'About' },
    { page: Page.Services, label: 'Services' },
    { page: Page.Pricing, label: 'Pricing' },
    { page: Page.Contact, label: 'Contact' },
  ];

  const NavLinkItems = () => (
    <>
      {navLinks.map(link => (
        <a 
          key={link.page} 
          className={`text-stone-700 text-base font-medium leading-normal hover:text-[#f2a60d] transition-colors cursor-pointer ${currentPage === link.page ? 'text-[#f2a60d]' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(link.page);
          }}
          href="#"
        >
          {link.label}
        </a>
      ))}
    </>
  );

  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-stone-200 px-4 sm:px-10 py-4 sticky top-0 bg-white/80 backdrop-blur-md z-40">
        <div 
          className="flex items-center gap-3 text-stone-800 cursor-pointer" 
          onClick={() => onNavigate(Page.Home)}
        >
          <div className="size-6 text-[#f2a60d]">
            <StarIcon />
          </div>
          <h2 className="text-stone-800 text-xl font-bold leading-tight tracking-[-0.015em]">Golden Touch Home Care</h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end items-center gap-8">
          <nav className="flex items-center gap-8">
            <NavLinkItems />
          </nav>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate(Page.ViewPlans)}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-11 px-5 bg-[#f2a60d] text-stone-900 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors"
            >
              <span className="truncate">Find Care</span>
            </button>
            <button 
              onClick={() => onNavigate(Page.SignUp)}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md h-11 px-5 bg-stone-100 text-stone-800 text-base font-bold leading-normal tracking-[0.015em] hover:bg-stone-200 transition-colors"
            >
              <span className="truncate">Become a Provider</span>
            </button>
          </div>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(true)} className="p-2 text-stone-700 hover:text-[#f2a60d]">
            <MenuIcon />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-50 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
          <div className="flex justify-between items-center p-4 border-b border-stone-200">
             <h2 className="text-stone-800 text-lg font-bold">Menu</h2>
             <button onClick={() => setIsMenuOpen(false)} className="p-2 text-stone-700 hover:text-[#f2a60d]">
                <XIcon />
             </button>
          </div>
          <nav className="flex flex-col items-center gap-8 mt-10 text-xl">
             <NavLinkItems />
          </nav>
          <div className="absolute bottom-10 left-4 right-4 flex flex-col gap-4">
             <button 
              onClick={() => onNavigate(Page.ViewPlans)}
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-5 bg-[#f2a60d] text-stone-900 text-base font-bold leading-normal tracking-[0.015em] hover:bg-amber-500 transition-colors"
            >
              <span className="truncate">Find Care</span>
            </button>
            <button 
              onClick={() => onNavigate(Page.SignUp)}
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-md h-12 px-5 bg-stone-100 text-stone-800 text-base font-bold leading-normal tracking-[0.015em] hover:bg-stone-200 transition-colors"
            >
              <span className="truncate">Become a Provider</span>
            </button>
          </div>
      </div>
    </>
  );
};

export default Header;
