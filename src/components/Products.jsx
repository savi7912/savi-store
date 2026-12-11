import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Eye, X, Plus, Minus } from 'lucide-react';
import { images } from '../assets/images';

const DEFAULT_PRODUCTS = [
    { id: 101, tag: 'BESTSELLER', name: 'Tailored Silk Dress', category: 'Women', price: '$129.00', oldPrice: '$165.00', image: images.women1, description: 'Breathable luxury silk-blend silhouette designed for effortless day-to-evening transitions.' },
    { id: 102, tag: 'NEW ARRIVAL', name: 'Structured Wool Blazer', category: 'Men', price: '$189.00', oldPrice: '$240.00', image: images.men3, description: 'Immaculately tailored wool-blend blazer with sharp lapels and satin lining.' },
    { id: 103, tag: 'LIMITED', name: 'Signature Leather Sneakers', category: 'Shoes', price: '$145.00', oldPrice: '$180.00', image: images.shoes2, description: 'Hand-finished low-profile calfskin sneakers engineered for all-day comfort.' },
    { id: 104, tag: 'TRENDING', name: 'Italian Linen Shirt', category: 'Shirts', price: '$95.00', oldPrice: '$125.00', image: images.shirts3, description: 'Lightweight pure linen shirt crafted for crisp warm-weather sophistication.' },
];

const Products = ({ products, searchQuery = '', onAddToCart, wishlistItems = [], onToggleWishlist }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);
    const [toast, setToast] = useState('');

    const productList = products && products.length > 0 ? products : DEFAULT_PRODUCTS;

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(''), 3000);
    };

    const query = searchQuery ? searchQuery.toLowerCase().trim() : '';
    const queryWords = query ? query.split(/\s+/) : [];

    const filteredProducts = queryWords.length > 0
        ? productList.filter((product) => {
            const targetText = `${product.name || product.title || ''} ${product.category || ''}`.toLowerCase();
            return queryWords.some(word => targetText.includes(word));
          })
        : productList;

    const itemsPerPage = 4;
    const totalSlides = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
    const startIndex = currentIndex * itemsPerPage;
    const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1 >= totalSlides ? 0 : prev + 1));
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 < 0 ? totalSlides - 1 : prev - 1));

    return (
        <section className='py-28 bg-[#0d0d0d] text-white relative overflow-hidden' id='products' data-aos='fade-up'>
            
            {toast && (
                <div className='fixed bottom-8 right-8 z-50 bg-white text-neutral-950 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce border border-neutral-200'>
                    <span className='text-xs font-extrabold uppercase tracking-widest'>{toast}</span>
                </div>
            )}

            <div className='container mx-auto px-4 md:px-8 lg:px-16 relative z-10'>
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-16' data-aos='fade-down'>
                    <div>
                        <h2 className='text-3xl sm:text-5xl font-light tracking-tight'>
                            TRENDING <span className='font-bold italic text-white'>SELECTIONS.</span>
                        </h2>
                    </div>
                    
                    {filteredProducts.length > itemsPerPage && (
                        <div className='flex items-center gap-3 mt-6 md:mt-0'>
                            <button onClick={prevSlide} className='p-3 rounded-full bg-white/10 hover:bg-white hover:text-neutral-950 transition-all duration-300 border border-white/15'>
                                <ChevronLeft size={18} />
                            </button>
                            <button onClick={nextSlide} className='p-3 rounded-full bg-white/10 hover:bg-white hover:text-neutral-950 transition-all duration-300 border border-white/15'>
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {currentProducts.map((product, idx) => {
                        const isLiked = wishlistItems.some(item => item.id === product.id);
                        const productName = product.name || product.title;

                        return (
                            <div
                                key={product.id}
                                onClick={() => {
                                    setQuickViewProduct(product);
                                    setSelectedSize('M');
                                    setQuantity(1);
                                }}
                                className='group bg-neutral-900/80 backdrop-blur-md rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl hover:border-neutral-600 transition-all duration-500 flex flex-col justify-between cursor-pointer relative'
                                data-aos='zoom-in'
                                data-aos-delay={idx * 100}
                            >
                                <div className='absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-mono tracking-widest text-amber-400 uppercase'>
                                    {product.tag || 'NEW'}
                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (onToggleWishlist) {
                                            onToggleWishlist(product);
                                            showToast(isLiked ? 'Removed from Wishlist' : 'Added to Wishlist ❤️');
                                        }
                                    }}
                                    className='absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white hover:text-neutral-950 transition-all shadow-lg text-white'
                                >
                                    <Heart size={16} className={`transition-colors ${isLiked ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'}`} />
                                </button>

                                <div className='relative h-80 overflow-hidden bg-white p-6 flex items-center justify-center border-b border-neutral-100'>
                                    <img 
                                        src={product.image} 
                                        alt={productName} 
                                        className='w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105' 
                                    />
                                    
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setQuickViewProduct(product);
                                            setSelectedSize('M');
                                            setQuantity(1);
                                        }}
                                        className='absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-neutral-950 text-white px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 shadow-2xl flex items-center gap-1.5 z-10'
                                    >
                                        <Eye size={14} />
                                        <span>Quick View</span>
                                    </button>
                                </div>

                                <div className='p-6 flex items-center justify-between bg-neutral-900'>
                                    <div>
                                        <h3 className='font-bold text-sm text-white tracking-wide mb-1'>{productName}</h3>
                                        <div className='flex items-center gap-2'>
                                            <span className='text-amber-400 font-extrabold text-xs'>{product.price}</span>
                                            {product.oldPrice && (
                                                <span className='text-neutral-500 line-through text-[11px]'>{product.oldPrice}</span>
                                            )}
                                        </div>
                                    </div>
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (onAddToCart) {
                                                onAddToCart(product, 'M', 1);
                                            }
                                        }}
                                        className='w-9 h-9 rounded-full bg-neutral-800 hover:bg-white hover:text-neutral-950 text-white flex items-center justify-center transition-colors shadow'
                                        title='Add to Bag'
                                    >
                                        <ShoppingBag size={15} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {quickViewProduct && (
                <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in'>
                    <div className='relative bg-neutral-900 border border-neutral-800 rounded-3xl max-w-3xl w-full p-6 md:p-10 shadow-2xl text-white'>
                        <button onClick={() => setQuickViewProduct(null)} className='absolute top-5 right-5 p-2.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors'>
                            <X size={20} />
                        </button>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 items-center'>
                            <div className='h-80 rounded-2xl overflow-hidden bg-white border border-neutral-200 p-6 flex items-center justify-center shadow-inner'>
                                <img 
                                    src={quickViewProduct.image} 
                                    alt={quickViewProduct.name || quickViewProduct.title} 
                                    className='w-full h-full object-contain mix-blend-multiply' 
                                />
                            </div>

                            <div className='flex flex-col justify-between space-y-4'>
                                <div>
                                    <span className='text-[10px] font-mono tracking-widest text-amber-400 uppercase'>{quickViewProduct.tag || 'NEW'}</span>
                                    <h3 className='text-2xl sm:text-3xl font-light tracking-tight mt-1 text-white'>{quickViewProduct.name || quickViewProduct.title}</h3>
                                    <p className='text-xl font-bold text-amber-400 mt-1'>{quickViewProduct.price}</p>
                                    <p className='text-neutral-400 text-xs sm:text-sm mt-3 font-light leading-relaxed'>{quickViewProduct.description}</p>
                                </div>

                                <div>
                                    <label className='text-[11px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2'>Select Size</label>
                                    <div className='flex gap-2'>
                                        {['S', 'M', 'L', 'XL'].map((size) => (
                                            <button key={size} onClick={() => setSelectedSize(size)} className={`w-10 h-10 rounded-xl text-xs font-bold transition-all border ${selectedSize === size ? 'bg-white text-neutral-950 border-white shadow' : 'bg-neutral-800 text-neutral-300 border-neutral-700'}`}>
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className='flex items-center gap-4 pt-2'>
                                    <div className='flex items-center bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden'>
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className='p-3 hover:bg-neutral-700 text-neutral-300'><Minus size={14} /></button>
                                        <span className='px-4 text-xs font-bold text-white'>{quantity}</span>
                                        <button onClick={() => setQuantity(quantity + 1)} className='p-3 hover:bg-neutral-700 text-neutral-300'><Plus size={14} /></button>
                                    </div>

                                    <button
                                        onClick={() => {
                                            if (onAddToCart) {
                                                onAddToCart(quickViewProduct, selectedSize, quantity);
                                            }
                                            setQuickViewProduct(null);
                                        }}
                                        className='flex-1 bg-white text-neutral-950 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 shadow-2xl'
                                    >
                                        <ShoppingBag size={16} />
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

export default Products;