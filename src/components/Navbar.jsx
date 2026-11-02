import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Heart, Menu, X, ShieldCheck } from 'lucide-react';

const Navbar = ({ onOpenCart, onOpenWishlist, onOpenLogin, onOpenAdmin, searchQuery, setSearchQuery, cartCount, wishlistCount }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories = [
    { name: 'HOME', href: '#' },
    { name: 'CATEGORIES', href: '#category-section' },
    { name: 'TRENDING', href: '#products' },
    { name: 'COLLECTION', href: '#collection-section' },
    { name: 'DEALS', href: '#deals' },
    { name: 'ABOUT US', href: '#footer' }
  ];

  return (
    <header className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-neutral-950/90 backdrop-blur-xl border-amber-500/20 shadow-2xl py-3' : 'bg-gradient-to-b from-neutral-950/90 to-transparent border-white/10 py-5'}`}>
      <div className='container mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between gap-4'>
        
        <div className='flex items-center gap-4'>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className='lg:hidden p-2 text-white hover:text-amber-400 transition-colors'
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a href='#' className='text-3xl font-serif font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-amber-300'>
            SAVI
          </a>
        </div>

        <div className='hidden md:flex items-center flex-1 max-w-lg mx-8'>
          <div className='relative w-full flex items-center'>
            <input 
              type='text' 
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search luxury collection (e.g. dress, shoes)...' 
              className='w-full bg-white/10 border border-white/20 rounded-full px-5 py-2.5 text-xs text-white placeholder-neutral-400 focus:outline-none focus:border-amber-400 transition-all shadow-inner'
            />
            <Search size={16} className='absolute right-4 text-amber-400 pointer-events-none' />
          </div>
        </div>

        <div className='flex items-center gap-4 sm:gap-6'>
          <button onClick={onOpenLogin} className='flex items-center gap-1.5 p-2 rounded-full bg-white/10 hover:bg-amber-500/20 border border-white/15 transition-all text-white' title='Account'>
            <User size={18} />
          </button>

          <button onClick={onOpenWishlist} className='relative p-2 rounded-full bg-white/10 hover:bg-amber-500/20 border border-white/15 transition-all text-white' title='Wishlist'>
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span className='absolute -top-1 -right-1 bg-amber-500 text-neutral-950 text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-black'>
                {wishlistCount}
              </span>
            )}
          </button>

          <button onClick={onOpenCart} className='relative flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-200 to-amber-400 text-neutral-950 hover:opacity-90 transition-all font-bold shadow-lg' title='Shopping Bag'>
            <ShoppingBag size={17} />
            <span className='text-xs font-black'>{cartCount}</span>
          </button>
        </div>
      </div>

      <div className='hidden lg:block border-t border-white/10 bg-neutral-900/60 backdrop-blur-md mt-3'>
        <div className='container mx-auto px-4 md:px-8 lg:px-12'>
          <nav className='flex items-center justify-center gap-10 py-2.5 text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-300'>
            {navCategories.map((cat, idx) => (
              <a 
                key={idx} 
                href={cat.href} 
                className='hover:text-amber-400 transition-colors py-1 relative group'
              >
                {cat.name}
                <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-full'></span>
              </a>
            ))}

            {/* Admin Panel Link Added in Navbar */}
            <button 
              onClick={onOpenAdmin}
              className='text-amber-400 hover:text-amber-300 transition-colors py-1 relative group flex items-center gap-1 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/30'
            >
              <ShieldCheck size={14} />
              Admin Panel
            </button>
          </nav>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className='lg:hidden bg-neutral-950/95 backdrop-blur-xl border-b border-white/20 px-6 py-6 space-y-4 animate-fade-in text-white'>
          <div className='relative flex items-center mb-4'>
            <input 
              type='text' 
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search luxury catalog...' 
              className='w-full bg-white/10 border border-white/20 rounded-full px-4 py-2.5 text-xs text-white placeholder-neutral-400 focus:outline-none'
            />
            <Search size={16} className='absolute right-4 text-amber-400' />
          </div>
          <div className='space-y-3 pt-2'>
            {navCategories.map((cat, idx) => (
              <a 
                key={idx} 
                href={cat.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className='block text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 hover:text-amber-400 py-2 border-b border-white/5'
              >
                {cat.name}
              </a>
            ))}

            {/* Mobile Admin Panel Button */}
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onOpenAdmin(); }}
              className='w-full text-left text-xs font-mono font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 py-2 flex items-center gap-2'
            >
              <ShieldCheck size={14} />
              Admin Panel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;