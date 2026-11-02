import React, { useState, useEffect } from 'react';
import women1 from '../assets/women1.png';
import women2 from '../assets/women2.png';
import men2 from '../assets/men2.png';
import pants3 from '../assets/pants3.png';
import { Heart, RefreshCcw, ShoppingCart, Star, Sparkles } from 'lucide-react';

const Deals = ({ onAddToCart, wishlistItems = [], onToggleWishlist }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [toast, setToast] = useState('');

    // --- LIVE COUNTDOWN TIMER STATE ---
    const [timeLeft, setTimeLeft] = useState({
        days: 216,
        hours: 7,
        mins: 41,
        secs: 43
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { days, hours, mins, secs } = prev;
                if (secs > 0) {
                    secs--;
                } else {
                    secs = 59;
                    if (mins > 0) {
                        mins--;
                    } else {
                        mins = 59;
                        if (hours > 0) {
                            hours--;
                        } else {
                            hours = 23;
                            if (days > 0) {
                                days--;
                            }
                        }
                    }
                }
                return { days, hours, mins, secs };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(''), 3000);
    };

    const dealOfTheDay = {
        id: 9001,
        name: 'Lastrami Deserunt',
        price: '$45.00',
        oldPrice: '$56.00',
        image: pants3,
        description: 'Exquisite tailored garment crafted from premium breathable fabric with contemporary styling.'
    };

    const featuredProducts = [
        { id: 9002, name: 'Falacata ground', price: '$52.00', oldPrice: '$60.00', change: '+13%', image: women1, rating: 4 },
        { id: 9003, name: 'Ground round', price: '$66.00', oldPrice: '$76.00', change: '+5%', image: women2, rating: 5, discount: '-13%' },
        { id: 9004, name: 'Benderlion officia', price: '$36.00', oldPrice: '$42.00', change: '+1%', image: men2, rating: 4 }
    ];

    const timerData = [
        { label: "Days", value: String(timeLeft.days).padStart(2, '0') },
        { label: "Hours", value: String(timeLeft.hours).padStart(2, '0') },
        { label: "Mins", value: String(timeLeft.mins).padStart(2, '0') },
        { label: "Secs", value: String(timeLeft.secs).padStart(2, '0') }
    ];

    const handleMainDealAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(dealOfTheDay, 'M', 1);
            showToast('Added Deal of the Day to Bag! 🛍️');
        }
    };

    const handleFeaturedAddToCart = (product) => {
        if (onAddToCart) {
            onAddToCart(product, 'M', 1);
            showToast(`Added ${product.name} to Bag! 🛍️`);
        }
    };

    const handleMainDealWishlist = () => {
        setIsLiked(!isLiked);
        if (onToggleWishlist) {
            onToggleWishlist(dealOfTheDay);
        }
        showToast(!isLiked ? 'Added to Wishlist ❤️' : 'Removed from Wishlist');
    };

    return (
        <section className='py-20 bg-gray-50 relative' data-aos='fade-up' id='deals'>
            
            {/* Floating Toast Notification */}
            {toast && (
                <div className='fixed bottom-8 right-8 z-50 bg-neutral-950 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-neutral-800'>
                    <Sparkles size={16} className='text-amber-400' />
                    <span className='text-xs font-extrabold uppercase tracking-widest'>{toast}</span>
                </div>
            )}

            <div className='container mx-auto px-4 md:px-8 lg:px-16'>
                <div className='grid md:grid-cols-2 gap-4 md:gap-6'>
                    
                    {/* LEFT: Deals Of The Day */}
                    <div className='bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col justify-between' data-aos='fade-right' data-aos-delay='200'>
                        <div>
                            <div className='flex items-center justify-between mb-4'>
                                <h2 className='text-xl md:text-2xl font-bold text-gray-900'>
                                    Deals Of The Day
                                </h2>
                                <span className='text-[10px] font-mono tracking-widest uppercase bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold'>
                                    Limited Time
                                </span>
                            </div>

                            <div className='flex flex-col sm:flex-row items-center gap-6'>
                                <div className='relative w-full sm:w-48 flex justify-center bg-gray-50 rounded-xl p-4' data-aos='zoom-in' data-aos-delay='300'>
                                    <img src={dealOfTheDay.image} alt={dealOfTheDay.name}
                                        className='rounded-lg w-36 h-36 sm:w-44 sm:h-44 object-contain filter drop-shadow-md'
                                    />
                                    <span className='absolute top-3 left-3 bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow'>
                                        -20%
                                    </span>
                                </div>

                                <div className='flex-1 text-center sm:text-left' data-aos='fade-up' data-aos-delay='400'>
                                    <h3 className='text-lg md:text-xl font-bold text-gray-900'>
                                        {dealOfTheDay.name}
                                    </h3>
                                    <div className='flex text-yellow-400 text-sm my-1 justify-center sm:justify-start'>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className='w-4 h-4 fill-yellow-400 stroke-yellow-400'/>
                                        ))}
                                    </div>
                                    <p className='text-gray-500 text-xs md:text-sm mb-3 leading-relaxed font-light'>
                                        {dealOfTheDay.description}
                                    </p>
                                    <div className='flex items-center gap-3 mb-4 justify-center sm:justify-start'>
                                        <span className='text-red-600 font-black text-xl md:text-2xl'>
                                            {dealOfTheDay.price}
                                        </span>
                                        <span className='text-gray-400 line-through text-sm font-medium'>
                                            {dealOfTheDay.oldPrice}
                                        </span>
                                    </div>
                                    <div className='flex items-center gap-2 justify-center sm:justify-start flex-wrap'>
                                        <button 
                                            onClick={handleMainDealAddToCart}
                                            className='bg-gray-900 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-lg'
                                        >
                                            <ShoppingCart size={14}/>
                                            <span>Add To Bag</span>
                                        </button>
                                        <button 
                                            onClick={handleMainDealWishlist}
                                            className={`p-2.5 border rounded-xl hover:bg-gray-100 transition-all ${isLiked ? 'border-red-500 bg-red-50' : 'border-gray-200'}`}
                                            title='Save to Wishlist'
                                        >
                                            <Heart size={16} className={isLiked ? 'fill-red-500 stroke-red-500' : 'stroke-gray-700'} />
                                        </button>
                                        <button 
                                            onClick={() => showToast('Deal details refreshed!')}
                                            className='p-2.5 border border-gray-200 rounded-xl hover:bg-gray-100 transition-all'
                                            title='Refresh'
                                        >
                                            <RefreshCcw size={16} className='text-gray-700'/>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Live Countdown Timer */}
                        <div className='flex flex-wrap justify-center gap-3 md:gap-4 mt-6 pt-4 border-t border-gray-100' data-aos='fade-up' data-aos-delay='500'>
                            {timerData.map((item, index) => (
                                <div key={index} className='text-center'>
                                    <div className='bg-gray-900 text-white px-3 py-2 rounded-xl min-w-12 md:min-w-16 shadow'>
                                        <span className='text-lg md:text-xl font-extrabold'>
                                            {item.value}
                                        </span>
                                    </div>
                                    <span className='text-[10px] uppercase font-mono tracking-wider text-gray-500 mt-1 block font-bold'>
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Featured Products */}
                    <div className='bg-white rounded-2xl shadow-md p-6 border border-gray-100 flex flex-col justify-between' data-aos='fade-down' data-aos-delay='200'>
                        <h2 className='text-xl md:text-2xl font-bold text-gray-900 mb-6' data-aos='fade-down'>
                            Featured Products
                        </h2>
                        
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                            {featuredProducts.map((product, idx) => {
                                const isItemLiked = wishlistItems.some(w => w.id === product.id);
                                return (
                                    <div key={product.id} className='bg-gray-50 rounded-xl p-4 text-center flex flex-col justify-between border border-gray-100 hover:shadow-lg transition-all duration-300 group' data-aos='zoom-in' data-aos-delay={300 + idx * 100}>
                                        <div>
                                            <div className='relative h-36 flex justify-center items-center bg-white rounded-lg p-2 mb-3'>
                                                <img src={product.image} alt={product.name}
                                                    className='h-full object-contain filter drop-shadow group-hover:scale-105 transition-transform'
                                                />
                                                {product.discount && (
                                                    <span className='absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full'>
                                                        {product.discount}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className='text-xs font-bold mt-1 text-gray-900 truncate'>
                                                {product.name}
                                            </h3>
                                            <div className='flex justify-center text-yellow-400 text-xs my-1'>
                                                {[...Array(product.rating)].map((_, i) => (
                                                    <Star key={i} className='w-3 h-3 fill-yellow-400 stroke-yellow-400'/>
                                                ))}
                                                {[...Array(5 - product.rating)].map((_, i) => (
                                                    <Star key={i} className='w-3 h-3 stroke-yellow-400 fill-none'/>
                                                ))}
                                            </div>
                                            <div className='flex justify-center gap-2 text-xs mb-3 font-bold'>
                                                <span className='text-red-600'>{product.price}</span>
                                                <span className='text-gray-400 line-through text-[11px]'>{product.oldPrice}</span>
                                            </div>
                                        </div>

                                        <div className='flex justify-center gap-1.5 pt-2 border-t border-gray-200/60'>
                                            <button 
                                                onClick={() => handleFeaturedAddToCart(product)}
                                                className='text-[11px] font-bold uppercase tracking-wider bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 flex items-center gap-1 transition-all shadow'
                                            >
                                                <ShoppingCart size={11}/> Add
                                            </button>
                                            <button 
                                                onClick={() => {
                                                    if (onToggleWishlist) onToggleWishlist(product);
                                                    showToast(isItemLiked ? 'Removed from Wishlist' : 'Added to Wishlist ❤️');
                                                }}
                                                className={`p-1.5 border rounded-lg transition-all ${isItemLiked ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-white'}`}
                                            >
                                                <Heart size={14} className={isItemLiked ? 'fill-red-500 stroke-red-500' : 'stroke-gray-700'} />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Deals;