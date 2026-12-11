import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import { ArrowUpRight } from 'lucide-react';
import orangeImg from '../assets/orangeImg.png';
import greenImg from '../assets/greenImg.png';
import redImg from '../assets/redImg.png';
import blueImg from '../assets/blueImg.png';

const Hero = ({ onOpenCart, onOpenWishlist, onOpenLogin, searchQuery, setSearchQuery, cartCount, wishlistCount }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [
        {
            bgColor: 'from-amber-950 via-neutral-950 to-neutral-900',
            accent: 'text-amber-400',
            title: 'Timeless Hardware & Style',
            description: 'Explore meticulously crafted accessories designed for everyday luxury.',
            image: orangeImg,
            alt: 'Featured Cap 1'
        },
        {
            bgColor: 'from-emerald-950 via-neutral-950 to-neutral-900',
            accent: 'text-emerald-400',
            title: 'Botanical Silk & Essentials',
            description: 'Discover premium apparel crafted with uncompromising textures and precision.',
            image: greenImg,
            alt: 'Featured Apparel 2'
        },
        {
            bgColor: 'from-rose-950 via-neutral-950 to-neutral-900',
            accent: 'text-rose-400',
            title: 'Exclusive Eveningwear',
            description: 'Bold statements and refined silhouettes tailored for special occasions.',
            image: redImg,
            alt: 'Featured Product 3'
        },
        {
            bgColor: 'from-sky-950 via-neutral-950 to-neutral-900',
            accent: 'text-sky-400',
            title: 'Grounded Luxury Goods',
            description: 'Modern aesthetics combined with utilitarian comfort and durability.',
            image: blueImg,
            alt: 'Featured Product 4'
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const currentSlide = slides[currentIndex];

    return (
        <div className={`relative min-h-[95vh] bg-gradient-to-br ${currentSlide.bgColor} text-white transition-all duration-1000 overflow-hidden flex flex-col justify-between`}>
            
            <Navbar 
                onOpenCart={onOpenCart} 
                onOpenWishlist={onOpenWishlist}
                onOpenLogin={onOpenLogin}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                cartCount={cartCount}
                wishlistCount={wishlistCount}
            />

            <div className='container mx-auto px-4 md:px-8 lg:px-16 pt-32 pb-16 flex-1 flex items-center relative z-10'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full'>
                    
                    <div className='lg:col-span-6 flex flex-col items-start justify-center space-y-6' data-aos='fade-right'>
                        
                        <h1 className='text-4xl sm:text-6xl font-light tracking-tight leading-[1.05]'>
                            THE ART OF <br />
                            <span className={`font-serif italic font-normal ${currentSlide.accent}`}>
                                {currentSlide.title}
                            </span>
                        </h1>

                        <p className='text-neutral-400 text-sm max-w-md font-light leading-relaxed'>
                            {currentSlide.description}
                        </p>

                        <div className='flex items-center gap-4 pt-2'>
                            <a href='#products' className='group bg-white text-neutral-950 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all duration-300 flex items-center gap-2 shadow-xl'>
                                <span>Discover Catalog</span>
                                <ArrowUpRight size={16} />
                            </a>
                        </div>

                        <div className='flex items-center gap-2 pt-6'>
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2 rounded-full transition-all duration-500 ${currentIndex === idx ? 'w-8 bg-white' : 'w-2 bg-white/30'}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className='lg:col-span-6 relative flex justify-center items-center'>
                        <div className='absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-10'>
                            <span className='text-[7rem] md:text-[12rem] font-black tracking-tighter uppercase whitespace-nowrap text-white'>
                                SAVI
                            </span>
                        </div>

                        {/* Floating Animation Effect added here */}
                        <div className='relative z-10 animate-bounce duration-1000' style={{ animationDuration: '4s' }} data-aos='zoom-in' data-aos-duration='1000'>
                            <img 
                                src={currentSlide.image} 
                                alt={currentSlide.alt}
                                className='w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] transition-all duration-700 hover:scale-105 cursor-pointer'
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Hero;