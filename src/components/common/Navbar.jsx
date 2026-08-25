import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Search, Heart, User, Sparkles, 
  Home, Info, HeartPulse, ShoppingBag, Stethoscope, AlertTriangle, 
  PhoneCall, ChevronDown, Award 
} from 'lucide-react';

export function Navbar({ 
  userProfile, 
  onOpenProfilePanel,
  onOpenSearch, 
  activeSection, 
  onNavigate,
  activePet 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  
  const mobileMenuRef = useRef(null);
  const moreDropdownRef = useRef(null);

  // Passive scroll listener for lightweight surface elevation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on click outside or Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setMoreDropdownOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (mobileMenuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
      if (moreDropdownOpen && moreDropdownRef.current && !moreDropdownRef.current.contains(e.target)) {
        setMoreDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, moreDropdownOpen]);

  // Primary navigation items
  const primaryNavItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'pet-owner', label: 'My Pet', icon: User },
    { id: 'care-activities', label: 'Activities', icon: HeartPulse },
    { id: 'veterinary', label: 'Veterinarians', icon: Stethoscope },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'adoption', label: 'Adoption', icon: Sparkles },
    { id: 'emergency', label: 'Emergency', icon: AlertTriangle, isEmergency: true }
  ];

  const secondaryNavItems = [
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
    { id: 'feedback', label: 'Feedback', icon: Award }
  ];

  const allNavItems = [...primaryNavItems, ...secondaryNavItems];

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
    onNavigate(id);
  };

  const userAvatar = userProfile?.avatar || activePet?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 w-full h-[68px] sm:h-[72px] lg:h-[76px] transition-[background-color,box-shadow,border-color] duration-150 flex items-center ${
        isScrolled 
          ? 'bg-white/98 backdrop-blur-md border-b border-[#E9DDE2] shadow-[0_4px_20px_rgba(232,93,140,0.08)]' 
          : 'bg-white border-b border-[#E9DDE2]/70 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          
          {/* Left: Brand Logo */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 text-left group focus:outline-none shrink-0"
            aria-label="FurEver Care Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-[#E85D8C] text-white flex items-center justify-center shadow-md transition-transform duration-150 group-hover:scale-105">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 100 100" fill="none">
                <path d="M50 34 C42 22, 24 24, 24 38 C24 50, 36 60, 50 72 C64 60, 76 50, 76 38 C76 24, 58 22, 50 34 Z" 
                      stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M50 48 C46 44, 40 48, 41 53 C42 57, 50 63, 50 63 C50 63, 58 57, 59 53 C60 48, 54 44, 50 48 Z" 
                      fill="currentColor" />
                <circle cx="36" cy="40" r="4" fill="currentColor" />
                <circle cx="45" cy="34" r="4.5" fill="currentColor" />
                <circle cx="55" cy="34" r="4.5" fill="currentColor" />
                <circle cx="64" cy="40" r="4" fill="currentColor" />
              </svg>
            </div>
            <div>
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#171717] flex items-center gap-1 leading-none">
                FurEver Care
              </span>
              <span className="hidden sm:block text-[9px] tracking-widest uppercase font-mono font-bold text-[#E85D8C] mt-1">
                They Deserve Forever Love
              </span>
            </div>
          </button>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 p-1 rounded-full bg-[#FFF5F8] border border-[#E9DDE2] shadow-sm" aria-label="Main Navigation">
            {primaryNavItems.map((item) => {
              const isActive = activeSection === item.id;
              const Icon = item.icon;
              const isExtraOnLg = ['products', 'adoption', 'emergency'].includes(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-150 items-center gap-1.5 ${
                    isExtraOnLg ? 'hidden xl:flex' : 'flex'
                  } ${
                    item.isEmergency
                      ? 'text-rose-600 hover:bg-rose-50 border border-rose-200'
                      : isActive
                      ? 'bg-[#E85D8C] text-white shadow-sm'
                      : 'text-[#171717] hover:text-[#C83E70] hover:bg-[#FDE3EC]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.isEmergency ? 'animate-pulse text-rose-500' : ''}`} />
                  <span>{item.label}</span>
                  {item.isEmergency && (
                    <span className="ml-0.5 px-1 py-0.2 text-[9px] font-bold rounded-full bg-rose-600 text-white uppercase font-mono">
                      24/7
                    </span>
                  )}
                </button>
              );
            })}

            {/* Desktop More Menu for Secondary & Collapsed Items */}
            <div className="relative" ref={moreDropdownRef}>
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`px-2.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 flex items-center gap-1 ${
                  secondaryNavItems.some(i => i.id === activeSection) || ['products', 'adoption', 'emergency'].includes(activeSection)
                    ? 'bg-[#E85D8C] text-white shadow-sm'
                    : 'text-[#171717] hover:text-[#C83E70] hover:bg-[#FDE3EC]'
                }`}
                title="More Navigation Options"
              >
                <span>More</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-52 bg-white text-[#171717] rounded-2xl border border-[#E9DDE2] shadow-xl p-1.5 z-50 animate-scaleIn">
                  {/* Items that collapse on 1024px-1279px */}
                  <div className="xl:hidden border-b border-[#E9DDE2] pb-1 mb-1">
                    {[
                      { id: 'products', label: 'Products', icon: ShoppingBag },
                      { id: 'adoption', label: 'Adoption', icon: Sparkles },
                      { id: 'emergency', label: 'Emergency 24/7', icon: AlertTriangle, isEmergency: true }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleLinkClick(item.id)}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left text-[#555555] hover:bg-[#FFF5F8] hover:text-[#E85D8C] transition-colors"
                        >
                          <Icon className={`w-4 h-4 ${item.isEmergency ? 'text-rose-500' : 'text-[#777777]'}`} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {secondaryNavItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleLinkClick(item.id)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left text-[#555555] hover:bg-[#FFF5F8] hover:text-[#E85D8C] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#777777]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right: Clean & Balanced Action Utilities */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Global Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5F8] hover:bg-[#FDE3EC] text-[#171717] text-xs font-medium border border-[#E9DDE2] transition-colors focus:outline-none shadow-sm"
              title="Search (Cmd+K / Ctrl+K)"
              aria-label="Open Search Modal"
            >
              <Search className="w-3.5 h-3.5 text-[#E85D8C]" />
              <span className="hidden sm:inline text-xs font-semibold">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[9px] font-mono rounded bg-white text-[#777777] border border-[#E9DDE2]">
                ⌘K
              </kbd>
            </button>

            {/* SEPARATE COMPACT CUSTOMER PROFILE ACCESS BUTTON */}
            <button
              onClick={onOpenProfilePanel}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#E9DDE2] hover:border-[#E85D8C] bg-white text-[#171717] transition-all duration-150 focus:outline-none shadow-sm shrink-0"
              title="Open Guardian Profile Panel"
              aria-label="Open Guardian Profile Panel"
            >
              {/* Customer Avatar Circle */}
              <div className="relative w-6 h-6 rounded-full overflow-hidden bg-[#E85D8C] text-white flex items-center justify-center font-bold text-xs shrink-0 border border-[#E9DDE2]">
                {userAvatar ? (
                  <img 
                    src={userAvatar} 
                    alt={userProfile?.name || 'Customer'} 
                    className="w-full h-full object-cover" 
                  />
                ) : (
                  <span>{userProfile?.name?.charAt(0) || 'A'}</span>
                )}
                <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-white" />
              </div>

              <div className="text-left hidden sm:block whitespace-nowrap">
                <div className="text-xs font-bold leading-none text-[#171717]">
                  {userProfile?.name || 'Ahmed'}
                </div>
                <div className="text-[8px] font-mono text-[#E85D8C] uppercase font-bold leading-none mt-0.5">
                  {userProfile?.category || 'Pet Owner'}
                </div>
              </div>

              <ChevronDown className="w-3.5 h-3.5 text-[#777777] shrink-0" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#171717] hover:bg-[#FFF5F8] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E85D8C]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Dropdown Drawer */}
      {mobileMenuOpen && (
        <div 
          ref={mobileMenuRef}
          className="lg:hidden fixed inset-x-0 top-[68px] sm:top-[72px] bg-white/98 backdrop-blur-xl border-b border-[#E9DDE2] p-4 sm:p-5 shadow-2xl transition-all duration-150 max-h-[85vh] overflow-y-auto animate-fadeIn z-50"
        >
          {/* Top Profile Snapshot in Mobile Menu */}
          <div 
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenProfilePanel();
            }}
            className="mb-4 p-3.5 rounded-2xl bg-[#FFF5F8] border border-[#E9DDE2] flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E85D8C] text-white flex items-center justify-center font-bold text-xs font-mono overflow-hidden">
                {userAvatar ? (
                  <img src={userAvatar} alt={userProfile?.name || 'Customer'} className="w-full h-full object-cover" />
                ) : (
                  <span>{userProfile?.name?.charAt(0) || 'A'}</span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#171717] group-hover:text-[#E85D8C] transition-colors">
                  {userProfile?.name || 'Ahmed'}
                </h4>
                <p className="text-[11px] text-[#777777]">
                  {userProfile?.category || 'Pet Owner'} • View Profile Panel
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#E85D8C] rotate-[-90deg]" />
          </div>

          {/* Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-2">
            {allNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl text-left font-semibold text-xs transition-colors ${
                    item.isEmergency
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : isActive
                      ? 'bg-[#E85D8C] text-white shadow-sm'
                      : 'bg-[#FFF5F8] text-[#171717] hover:bg-[#FDE3EC] hover:text-[#C83E70]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${item.isEmergency ? 'text-rose-500 shrink-0' : 'shrink-0'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
