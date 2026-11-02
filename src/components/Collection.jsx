import React, { useState } from 'react';
import set from '../assets/set.png';
import dress from '../assets/dress.png';
import hat from '../assets/hat.png';
import red_shoes from '../assets/red_shoes.png';
import { ArrowUpRight, Sparkles, X, ShoppingBag, Eye, Heart, Plus, Minus } from 'lucide-react';

const Collection = ({ onAddToCart, wishlistItems = [], onToggleWishlist }) => {
    const [activeCollection, setActiveCollection] = useState(null);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [selectedOption, setSelectedOption] = useState('M');
    const [quantity, setQuantity] = useState(1);
    const [toast, setToast] = useState('');

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(''), 3000);
    };

    const collectionsData = [
        {
            id: 1, 
            name: "Accessories", 
            type: 'accessory',
            tagline: 'Timeless Hardware & Details',
            count: '248', 
            color: 'bg-emerald-50 hover:bg-emerald-100/80',
            textColor: 'text-emerald-950', 
            image: set,
            description: 'Elevate your daily ensembles with meticulously crafted luxury hardware and minimalist essentials.',
            products: [
                { id: 1001, name: 'Gold Chain Necklace', type: 'accessory', options: ['Gold', 'Silver', 'Rose Gold'], price: '$120.00', oldPrice: '$150.00', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80', description: '18K gold plated minimalist chain designed for everyday elegance.' },
                { id: 1002, name: 'Silk Designer Scarf', type: 'accessory', options: ['Emerald', 'Ivory', 'Noir'], price: '$85.00', oldPrice: '$110.00', image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600&auto=format&fit=crop&q=80', description: 'Pure French silk scarf featuring an abstract artistic print.' },
                { id: 1003, name: 'Minimalist Wristwatch', type: 'accessory', options: ['Black Leather', 'Brown Leather', 'Steel Mesh'], price: '$210.00', oldPrice: '$280.00', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80', description: 'Stainless steel slim profile watch with interchangeable straps.' }
            ]
        },
        {
            id: 2, 
            name: "Dress", 
            type: 'apparel',
            tagline: 'Fluid Silhouettes & Drapes',
            count: '362', 
            color: 'bg-sky-50 hover:bg-sky-100/80',
            textColor: 'text-sky-950', 
            image: dress,
            description: 'From effortless summer slips to structured evening gowns, experience uncompromised grace.',
            products: [
                { id: 2001, name: 'Silk Evening Gown', type: 'apparel', options: ['S', 'M', 'L', 'XL'], price: '$240.00', oldPrice: '$320.00', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&auto=format&fit=crop&q=80', description: 'Floor-length satin gown crafted for galas and high-profile events.' },
                { id: 2002, name: 'Floral Summer Dress', type: 'apparel', options: ['S', 'M', 'L', 'XL'], price: '$95.00', oldPrice: '$130.00', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop&q=80', description: 'Lightweight breathable cotton dress with delicate floral patterns.' },
                { id: 2003, name: 'Structured Wrap Dress', type: 'apparel', options: ['S', 'M', 'L', 'XL'], price: '$145.00', oldPrice: '$190.00', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80', description: 'Professional wrap dress featuring a sharp waist tie and clean collar.' }
            ]
        },
        {
            id: 3, 
            name: "Women Handbags", 
            type: 'bag',
            tagline: 'Architectural Leather Goods',
            count: '448', 
            color: 'bg-rose-50 hover:bg-rose-100/80',
            textColor: 'text-rose-950', 
            image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
            description: 'Sculpted from full-grain Italian leather, combining utilitarian storage with uncompromising elegance.',
            products: [
                { id: 3001, name: 'Classic Leather Tote', type: 'bag', options: ['Pebble Black', 'Cognac Brown', 'Ecru White'], price: '$180.00', oldPrice: '$240.00', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80', description: 'Spacious everyday tote crafted from pebble-grain Italian leather.' },
                { id: 3002, name: 'Structured Crossbody', type: 'bag', options: ['Pebble Black', 'Cognac Brown', 'Ecru White'], price: '$130.00', oldPrice: '$170.00', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80', description: 'Compact leather crossbody bag with custom gold hardware.' },
                { id: 3003, name: 'Designer Evening Clutch', type: 'bag', options: ['Midnight Black', 'Champagne Gold', 'Ruby Red'], price: '$110.00', oldPrice: '$150.00', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&auto=format&fit=crop&q=80', description: 'Sleek leather clutch designed to hold your essentials for formal evenings.' }
            ]
        },
        {
            id: 4, 
            name: "Hat", 
            type: 'hat',
            tagline: 'Statement Headwear',
            count: '1148', 
            color: 'bg-neutral-100 hover:bg-neutral-200/80',
            textColor: 'text-neutral-950', 
            image: hat,
            description: 'Define your silhouette with classic fedoras, contemporary straw hats, and winter beanies.',
            products: [
                { id: 4001, name: 'Wool Fedora Hat', type: 'hat', options: ['55cm (S)', '57cm (M)', '59cm (L)'], price: '$75.00', oldPrice: '$100.00', image: hat, description: '100% Australian wool fedora with a structured wide brim.' },
                { id: 4002, name: 'Classic Panama Straw Hat', type: 'hat', options: ['55cm (S)', '57cm (M)', '59cm (L)'], price: '$65.00', oldPrice: '$85.00', image: hat, description: 'Hand-woven breathable straw panama hat for timeless sun protection.' },
                { id: 4003, name: 'Knit Winter Beanie', type: 'hat', options: ['One Size Fits All'], price: '$45.00', oldPrice: '$65.00', image: hat, description: 'Soft ribbed knit beanie styled for modern streetwear and cold weather.' }
            ]
        },
        {
            id: 5, 
            name: "Shoes", 
            type: 'shoes',
            tagline: 'Grounded in Luxury',
            count: '165', 
            color: 'bg-amber-50 hover:bg-amber-100/80',
            textColor: 'text-amber-950', 
            image: red_shoes,
            description: 'Engineered for comfort without sacrificing aesthetic authority. From runway heels to minimal loafers.',
            products: [
                { id: 5001, name: 'Crimson Stiletto Heels', type: 'shoes', options: ['US 6', 'US 7', 'US 8', 'US 9'], price: '$160.00', oldPrice: '$220.00', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format&fit=crop&q=80', description: 'Glossy patent leather heels designed for powerful statement steps.' },
                { id: 5002, name: 'Minimalist Leather Sneakers', type: 'shoes', options: ['US 7', 'US 8', 'US 9', 'US 10'], price: '$110.00', oldPrice: '$140.00', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80', description: 'Clean low-profile leather sneakers matching any contemporary outfit.' },
                { id: 5003, name: 'Classic Oxford Loafers', type: 'shoes', options: ['US 7', 'US 8', 'US 9', 'US 10'], price: '$135.00', oldPrice: '$175.00', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80', description: 'Polished calfskin leather loafers for formal and business attire.' }
            ]
        },
    ];

    const CategoryCard = ({ cat, aosDelay }) => (
        <div
            data-aos='fade-right'
            data-aos-delay={aosDelay}
            onClick={() => setActiveCollection(cat)}
            className={`${cat.color} ${cat.textColor} rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 relative flex flex-col justify-between group hover:-translate-y-2 cursor-pointer border border-black/5 overflow-hidden`}
        >
            <div className='z-10 relative flex justify-between items-start'>
                <div>
                    <span className='text-[9px] uppercase font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-black/5 font-bold'>Collection</span>
                    <h3 className='text-xl font-extrabold tracking-tight mt-2'>{cat.name}</h3>
                    <p className='text-2xl md:text-3xl font-black mt-1'>{cat.count} <span className='text-xs font-normal opacity-60'>items</span></p>
                </div>
                <div className='w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-45'>
                    <ArrowUpRight size={18} className='text-neutral-950' />
                </div>
            </div>
            
            <div className='relative h-36 flex items-center justify-center mt-4'>
                <img src={cat.image} alt={cat.name} className='w-full h-full object-contain filter drop-shadow-xl transition-transform duration-700 group-hover:scale-110' />
            </div>
        </div>
    );

    const BigCategoryCard = ({ cat }) => (
        <div
            data-aos='zoom-in'
            data-aos-delay="400"
            onClick={() => setActiveCollection(cat)}
            className={`${cat.color} ${cat.textColor} rounded-3xl p-8 md:p-10 h-full flex flex-col justify-between shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden group hover:-translate-y-2 cursor-pointer border border-black/5`}
        >
            <div className='z-10 relative flex justify-between items-start'>
                <div>
                    <span className='text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded-full bg-black/5 font-bold inline-flex items-center gap-1.5'>
                        <Sparkles size={10} className='text-amber-600' />
                        Featured Spotlight
                    </span>
                    <h3 className='text-3xl md:text-4xl font-extrabold tracking-tight mt-4'>{cat.name}</h3>
                    <p className='text-4xl md:text-5xl font-black mt-2'>{cat.count} <span className='text-sm font-normal opacity-60'>pieces</span></p>
                    <p className='text-xs opacity-70 font-medium uppercase tracking-wider mt-1'>{cat.tagline}</p>
                </div>
                <div className='w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-45'>
                    <ArrowUpRight size={22} className='text-neutral-950' />
                </div>
            </div>
            
            <div className='relative h-64 md:h-80 flex items-center justify-center mt-6'>
                <img src={cat.image} alt={cat.name} className='w-full h-full object-contain filter drop-shadow-2xl transition-transform duration-700 group-hover:scale-110' />
            </div>
        </div>
    );

    return (
        <section className='py-28 bg-[#f8f7f4] overflow-hidden relative'>
            
            {toast && (
                <div className='fixed bottom-8 right-8 z-50 bg-neutral-950 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-neutral-800'>
                    <Sparkles size={16} className='text-amber-400' />
                    <span className='text-xs font-extrabold uppercase tracking-widest'>{toast}</span>
                </div>
            )}

            <div className='container mx-auto px-4 md:px-8 lg:px-16 relative z-10'>
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-16' data-aos='fade-down'>
                    <div>
                        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/5 border border-neutral-900/10 text-[11px] font-mono tracking-widest uppercase text-amber-800 mb-3 font-bold'>
                            <Sparkles size={12} />
                            <span>Curated Directory</span>
                        </div>
                        <h2 className='text-3xl sm:text-5xl font-light tracking-tight text-neutral-950'>
                            SHOP BY <span className='font-bold italic text-neutral-900'>COLLECTION.</span>
                        </h2>
                    </div>
                    <p className='text-neutral-600 text-sm max-w-sm mt-4 md:mt-0 font-light leading-relaxed'>
                        Click any collection to explore dedicated category items with custom options.
                    </p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='flex flex-col gap-8'>
                        {collectionsData.slice(0, 2).map((cat, idx) => (
                            <CategoryCard key={cat.id} cat={cat} aosDelay={idx * 200} />
                        ))}
                    </div>
                    <div className='flex flex-col'>
                        <BigCategoryCard cat={collectionsData[2]}/>
                    </div>
                    <div className='flex flex-col gap-8'>
                        {collectionsData.slice(3, 5).map((cat, idx) => (
                            <CategoryCard key={cat.id} cat={cat} aosDelay={idx * 200} />
                        ))}
                    </div>
                </div>
            </div>

            {activeCollection && (
                <div className='fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md animate-fade-in p-4 md:p-10 flex items-center justify-center'>
                    <div className='relative bg-white border border-neutral-200 rounded-3xl max-w-5xl w-full p-6 md:p-12 shadow-2xl text-neutral-900 my-auto'>
                        
                        <button
                            onClick={() => setActiveCollection(null)}
                            className='absolute top-5 right-5 p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors z-20'
                        >
                            <X size={20} />
                        </button>

                        <div className='border-b border-neutral-100 pb-6 mb-8'>
                            <span className='px-3 py-1 rounded-full bg-neutral-950 text-white text-[10px] font-mono uppercase tracking-widest font-bold'>
                                Exclusive Curation
                            </span>
                            <h3 className='text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950 mt-2'>
                                {activeCollection.name} Showcase
                            </h3>
                            <p className='text-neutral-600 text-sm mt-1 max-w-xl font-light'>
                                {activeCollection.description}
                            </p>
                        </div>

                        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
                            {activeCollection.products.map((item) => {
                                const isLiked = wishlistItems.some(w => w.id === item.id);
                                return (
                                    <div 
                                        key={item.id}
                                        className='group bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-200 flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-300'
                                    >
                                        <div className='relative h-60 bg-white p-4 flex items-center justify-center overflow-hidden border-b border-neutral-100'>
                                            <img 
                                                src={item.image} 
                                                alt={item.name} 
                                                className='w-full h-full object-contain p-2 rounded-xl transition-transform duration-700 group-hover:scale-105'
                                            />
                                            
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onToggleWishlist(item);
                                                    showToast(isLiked ? 'Removed from Wishlist' : 'Added to Wishlist ❤️');
                                                }}
                                                className='absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow border border-neutral-200 flex items-center justify-center hover:scale-110 transition-transform'
                                            >
                                                <Heart size={16} className={`transition-colors ${isLiked ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-neutral-700'}`} />
                                            </button>

                                            <button
                                                onClick={() => {
                                                    setQuickViewProduct(item);
                                                    setSelectedOption(item.options[0]);
                                                    setQuantity(1);
                                                }}
                                                className='absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-neutral-950 text-white px-5 py-2 rounded-full text-[11px] font-extrabold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg flex items-center gap-1'
                                            >
                                                <Eye size={13} />
                                                <span>Quick View</span>
                                            </button>
                                        </div>

                                        <div className='p-5 flex items-center justify-between'>
                                            <div>
                                                <h4 className='font-bold text-sm text-neutral-900'>{item.name}</h4>
                                                <div className='flex items-center gap-2 mt-1'>
                                                    <span className='font-extrabold text-neutral-950 text-xs'>{item.price}</span>
                                                    <span className='text-neutral-400 line-through text-[11px]'>{item.oldPrice}</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setQuickViewProduct(item);
                                                    setSelectedOption(item.options[0]);
                                                    setQuantity(1);
                                                }}
                                                className='w-9 h-9 rounded-full bg-neutral-950 text-white flex items-center justify-center hover:bg-neutral-800 transition-colors shadow'
                                            >
                                                <ShoppingBag size={15} />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {quickViewProduct && (
                <div className='fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in'>
                    <div className='relative bg-white border border-neutral-200 rounded-3xl max-w-2xl w-full p-6 md:p-10 shadow-2xl text-neutral-900'>
                        <button onClick={() => setQuickViewProduct(null)} className='absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200'>
                            <X size={20} />
                        </button>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 items-center'>
                            <div className='h-72 rounded-2xl overflow-hidden bg-neutral-100 p-4 flex items-center justify-center'>
                                <img 
                                    src={quickViewProduct.image} 
                                    alt={quickViewProduct.name} 
                                    className='w-full h-full object-contain p-2 rounded-xl' 
                                />
                            </div>

                            <div className='flex flex-col justify-between space-y-4'>
                                <div>
                                    <h3 className='text-2xl font-bold text-neutral-950'>{quickViewProduct.name}</h3>
                                    <p className='text-lg font-extrabold text-neutral-900 mt-1'>{quickViewProduct.price}</p>
                                    <p className='text-neutral-600 text-xs mt-2 leading-relaxed'>{quickViewProduct.description}</p>
                                </div>

                                <div>
                                    <label className='text-[10px] uppercase tracking-widest text-neutral-500 font-semibold block mb-1.5'>
                                        {quickViewProduct.type === 'bag' || quickViewProduct.type === 'accessory' ? 'Select Finish / Color' : 'Select Size'}
                                    </label>
                                    <div className='flex flex-wrap gap-2'>
                                        {quickViewProduct.options.map((opt) => (
                                            <button 
                                                key={opt} 
                                                onClick={() => setSelectedOption(opt)} 
                                                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${selectedOption === opt ? 'bg-neutral-950 text-white border-neutral-950 shadow' : 'bg-neutral-100 text-neutral-700 border-neutral-200 hover:bg-neutral-200'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className='flex items-center gap-3 pt-2'>
                                    <div className='flex items-center bg-neutral-100 border border-neutral-300 rounded-xl overflow-hidden'>
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className='p-2.5 hover:bg-neutral-200'><Minus size={13} /></button>
                                        <span className='px-3 text-xs font-bold'>{quantity}</span>
                                        <button onClick={() => setQuantity(quantity + 1)} className='p-2.5 hover:bg-neutral-200'><Plus size={13} /></button>
                                    </div>

                                    <button
                                        onClick={() => {
                                            if (onAddToCart) {
                                                onAddToCart(quickViewProduct, selectedOption, quantity);
                                                showToast(`Added ${quantity}x ${quickViewProduct.name} (${selectedOption}) to Bag!`);
                                            }
                                            setQuickViewProduct(null);
                                            setActiveCollection(null);
                                        }}
                                        className='flex-1 bg-neutral-950 text-white py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-800 shadow-xl flex items-center justify-center gap-2'
                                    >
                                        <ShoppingBag size={15} />
                                        <span>Add to Bag</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
export default Collection;