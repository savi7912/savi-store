import React from 'react';
import { ShoppingBag, Heart, User, Search, ShieldCheck } from 'lucide-react';

const Navbar = ({
    onOpenCart,
    onOpenWishlist,
    onOpenLogin,
    onOpenAdmin,
    searchQuery = '',
    setSearchQuery,
    cartCount = 0,
    wishlistCount = 0
}) => {
    return (
        <header className='w-full z-30 border-b border-white/10 bg-black/20 backdrop-blur-md'>
            <div className='container mx-auto px-4 md:px-8 lg:px-16 py-4 flex flex-wrap items-center justify-between gap-4'>
                <a href='#' className='text-2xl font-black tracking-widest uppercase text-white'>
                    SAVI
                </a>

                <nav className='hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-neutral-300'>
                    <a href='#category-section' className='hover:text-white transition-colors'>Categories</a>
                    <a href='#products' className='hover:text-white transition-colors'>Products</a>
                    <a href='#collection-section' className='hover:text-white transition-colors'>Collection</a>
                    <a href='#deals' className='hover:text-white transition-colors'>Deals</a>
                </nav>

                <div className='flex items-center gap-2 sm:gap-3'>
                    {setSearchQuery && (
                        <div className='hidden sm:flex items-center bg-white/10 border border-white/15 rounded-full px-3 py-1.5'>
                            <Search size={14} className='text-neutral-400 mr-2' />
                            <input
                                type='text'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder='Search...'
                                className='bg-transparent text-xs text-white placeholder-neutral-400 outline-none w-28 md:w-36'
                            />
                        </div>
                    )}

                    <button
                        type='button'
                        onClick={onOpenAdmin}
                        className='flex items-center gap-1.5 px-3 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-neutral-950 border border-amber-400/30 text-xs font-bold transition-all'
                        title='Open Admin Panel'
                    >
                        <ShieldCheck size={15} />
                        <span className='hidden sm:inline'>Admin</span>
                    </button>

                    <button
                        type='button'
                        onClick={onOpenLogin}
                        className='p-2.5 rounded-full bg-white/10 hover:bg-white hover:text-neutral-950 text-white border border-white/15 transition-all'
                        title='Login'
                    >
                        <User size={16} />
                    </button>

                    <button
                        type='button'
                        onClick={onOpenWishlist}
                        className='relative p-2.5 rounded-full bg-white/10 hover:bg-white hover:text-neutral-950 text-white border border-white/15 transition-all'
                        title='Wishlist'
                    >
                        <Heart size={16} />
                        {wishlistCount > 0 && (
                            <span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center'>
                                {wishlistCount}
                            </span>
                        )}
                    </button>

                    <button
                        type='button'
                        onClick={onOpenCart}
                        className='relative p-2.5 rounded-full bg-white/10 hover:bg-white hover:text-neutral-950 text-white border border-white/15 transition-all'
                        title='Shopping Bag'
                    >
                        <ShoppingBag size={16} />
                        {cartCount > 0 && (
                            <span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-neutral-950 text-[10px] font-extrabold flex items-center justify-center'>
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;