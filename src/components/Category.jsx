import React, { useState } from 'react';
import { images } from '../assets/images';
import { X, ShoppingBag, Star, ArrowUpRight, Plus, Minus } from 'lucide-react';

const Category = ({ onAddToCart }) => {
    const [activeTab, setActiveTab] = useState('women');
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);

    const tabs = [
        { id: 'women', name: 'Women', image: images.women },
        { id: 'men', name: 'Men', image: images.men },
        { id: 'kids', name: 'Kids', image: images.kids },
        { id: 'shoes', name: 'Shoes', image: images.shoes },
        { id: 'pants', name: 'Pants', image: images.pants },
        { id: 'shirts', name: 'Shirts', image: images.shirts },
    ];

    const products = {
        women: [
            { id: 1, name: 'Summer Dress', price: '$49.99', image: images.women1, description: 'Lightweight and breathable silk-blend fabric, perfect for warm summer days and sophisticated evenings.' },
            { id: 2, name: 'Elegant Blouse', price: '$39.99', image: images.women2, description: 'Sophisticated tailored blouse designed for professional and casual chic settings.' },
            { id: 3, name: 'Denim Jacket', price: '$79.99', image: images.women3, description: 'Classic rugged denim with a modern relaxed fit. An essential layering piece for all seasons.' },
            { id: 4, name: 'Floral Skirt', price: '$44.99', image: images.women4, description: 'Vibrant floral print skirt with a flowing silhouette for graceful and effortless movement.' },
        ],
        men: [
            { id: 1, name: 'Casual Shirt', price: '$49.99', image: images.men1, description: 'Premium organic cotton casual shirt built for daily comfort and timeless elegance.' },
            { id: 2, name: 'Slim jeans', price: '$59.99', image: images.men2, description: 'Stretch denim engineered for a sharp, tailored silhouette without sacrificing daily comfort.' },
            { id: 3, name: 'Blazer', price: '$129.99', image: images.men3, description: 'Immaculately structured wool-blend blazer to elevate your formal and smart-casual attire.' },
            { id: 4, name: 'T-Shirt', price: '$29.99', image: images.men4, description: 'Ultra-soft combed cotton basic t-shirt designed for a clean, minimalist everyday look.' },
        ],
        kids: [
            { id: 1, name: 'Kids T-Shirt', price: '$19.99', image: images.kids1, description: 'Durable, ultra-soft cotton t-shirt made for active play and all-day comfort.' },
            { id: 2, name: 'Kids Jeans', price: '$29.99', image: images.kids2, description: 'Flexible stretch denim designed to keep up with active play and growing kids.' },
            { id: 3, name: 'Kids Dress', price: '$39.99', image: images.kids3, description: 'Playful and breathable dress featuring cheerful designs and premium stitching.' },
            { id: 4, name: 'Kids Shoes', price: '$22.99', image: images.kids4, description: 'Lightweight supportive footwear crafted with cushioned soles for little explorers.' },
        ],
        shoes: [
            { id: 1, name: 'Running Shoes', price: '$89.99', image: images.shoes1, description: 'High-performance cushioning and breathable mesh engineered for your daily workouts.' },
            { id: 2, name: 'Casual Sneakers', price: '$69.99', image: images.shoes2, description: 'Versatile low-profile leather sneakers that complement any contemporary outfit.' },
            { id: 3, name: 'Formal Shoes', price: '$99.99', image: images.shoes3, description: 'Genuine polished calfskin leather shoes for formal galas and business meetings.' },
            { id: 4, name: 'Sandals', price: '$39.99', image: images.shoes4, description: 'Ergonomic open-toe sandals designed with supreme arch support for relaxation.' },
        ],
        pants: [
            { id: 1, name: 'Denim Jeans', price: '$89.99', image: images.pants1, description: 'Classic heavy-duty selvedge denim built to last with an authentic vintage wash.' },
            { id: 2, name: 'Chino Pants', price: '$69.99', image: images.pants2, description: 'Smart casual twill chinos offering a polished, sharp look for work or weekends.' },
            { id: 3, name: 'Joggers', price: '$99.99', image: images.pants3, description: 'Plush organic fleece joggers combining athletic functionality with luxury street style.' },
            { id: 4, name: 'Cargo Pants', price: '$39.99', image: images.pants4, description: 'Utilitarian multi-pocket cargo trousers tailored with a modern tapered fit.' },
        ],
        shirts: [
            { id: 1, name: 'Cotton Shirt', price: '$89.99', image: images.shirts1, description: 'Crisp Italian cotton shirt custom-tailored for refined everyday sophistication.' },
            { id: 2, name: 'Oxford Shirt', price: '$69.99', image: images.shirts2, description: 'Traditional heavy-weave Oxford shirt that transitions seamlessly from office to dinner.' },
            { id: 3, name: 'Linen Shirt', price: '$99.99', image: images.shirts3, description: 'Light and airy pure French linen shirt designed for warm-weather luxury.' },
            { id: 4, name: 'Casual Shirt', price: '$39.99', image: images.shirts4, description: 'Relaxed fit patterned shirt adding a subtle touch of personality to your wardrobe.' }
        ]
    };

    return (
        <section className='py-24 bg-[#f4f3f0] text-neutral-900 relative overflow-hidden' id='collection' data-aos='fade-up'>
            
            <div className='container mx-auto px-4 md:px-8 lg:px-16 relative z-10'>
                
                <div className='flex flex-col md:flex-row md:items-end justify-between mb-16' data-aos='fade-down'>
                    <div>
                        <span className='text-xs uppercase font-mono tracking-widest text-amber-700 font-bold'>Catalog Discovery</span>
                        <h2 className='text-3xl sm:text-5xl font-light tracking-tight mt-2 text-neutral-950'>
                            SHOP BY <span className='font-bold italic text-neutral-900'>CATEGORY.</span>
                        </h2>
                    </div>
                    <p className='text-neutral-600 text-sm max-w-sm mt-4 md:mt-0 font-light leading-relaxed'>
                        Explore our meticulously curated selections designed for the contemporary wardrobe.
                    </p>
                </div>

                <div className='flex flex-wrap justify-center gap-3 sm:gap-4 mb-16' data-aos='fade-up' data-aos-delay='200'>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`group flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 border ${
                                activeTab === tab.id
                                    ? 'bg-neutral-950 text-white border-neutral-950 shadow-xl scale-105'
                                    : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-100'
                            }`}
                        >
                            <div className='w-6 h-6 overflow-hidden rounded-full bg-neutral-100 flex items-center justify-center p-0.5'>
                                <img src={tab.image} alt={tab.name} className='w-full h-full object-contain filter group-hover:scale-110 transition-transform' />
                            </div>
                            <span className='text-xs font-bold uppercase tracking-wider'>{tab.name}</span>
                        </button>
                    ))}
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {products[activeTab]?.map((product, idx) => (
                        <div
                            key={product.id}
                            className='group bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-xl hover:shadow-2xl hover:border-neutral-300 transition-all duration-500 flex flex-col justify-between'
                            data-aos='zoom-in'
                            data-aos-delay={idx * 100}
                        >
                            <div className='relative h-72 overflow-hidden bg-white p-6 flex items-center justify-center'>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className='w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105'
                                />
                                <div className='absolute inset-0 bg-neutral-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                                
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setQuickViewProduct(product);
                                        setQuantity(1);
                                    }}
                                    className='absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-neutral-950 text-white px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 shadow-2xl flex items-center gap-1.5'
                                >
                                    <span>Quick View</span>
                                    <ArrowUpRight size={14} />
                                </button>
                            </div>

                            <div className='p-6 flex items-center justify-between border-t border-neutral-100 bg-white'>
                                <div>
                                    <h3 className='font-bold text-sm text-neutral-900 tracking-wide mb-1'>{product.name}</h3>
                                    <p className='text-neutral-600 font-semibold text-xs'>{product.price}</p>
                                </div>
                                <button 
                                    onClick={() => {
                                        setQuickViewProduct(product);
                                        setQuantity(1);
                                    }}
                                    className='w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-950 hover:text-white text-neutral-900 flex items-center justify-center transition-colors shadow'
                                    title="Quick View"
                                >
                                    <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {quickViewProduct && (
                <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in'>
                    <div className='relative bg-white border border-neutral-200 rounded-3xl max-w-3xl w-full p-6 md:p-10 shadow-2xl text-neutral-900'>
                        
                        <button
                            onClick={() => setQuickViewProduct(null)}
                            className='absolute top-5 right-5 p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors'
                        >
                            <X size={20} />
                        </button>

                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 items-center'>
                            
                            <div className='h-80 rounded-2xl overflow-hidden bg-white border border-neutral-200 p-4 flex items-center justify-center shadow-inner'>
                                <img src={quickViewProduct.image} alt={quickViewProduct.name} className='w-full h-full object-contain mix-blend-multiply' />
                            </div>

                            <div className='flex flex-col justify-between space-y-4'>
                                <div>
                                    <div className='flex items-center gap-1.5 text-amber-600 mb-2'>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={13} className='fill-amber-600' />
                                        ))}
                                        <span className='text-xs text-neutral-500 ml-1 font-mono'>(4.9 / 140 Reviews)</span>
                                    </div>
                                    <h3 className='text-2xl sm:text-3xl font-light tracking-tight text-neutral-950'>{quickViewProduct.name}</h3>
                                    <p className='text-xl font-bold text-neutral-900 mt-1'>{quickViewProduct.price}</p>
                                    <p className='text-neutral-600 text-xs sm:text-sm mt-3 font-light leading-relaxed'>
                                        {quickViewProduct.description}
                                    </p>
                                </div>

                                <div>
                                    <label className='text-[11px] uppercase tracking-widest text-neutral-500 font-semibold block mb-2'>Select Size</label>
                                    <div className='flex gap-2'>
                                        {['S', 'M', 'L', 'XL'].map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSize(size)}
                                                className={`w-10 h-10 rounded-xl text-xs font-bold transition-all border ${
                                                    selectedSize === size
                                                        ? 'bg-neutral-950 text-white border-neutral-950 shadow'
                                                        : 'bg-neutral-100 text-neutral-700 border-neutral-300 hover:border-neutral-400'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className='flex items-center gap-4 pt-2'>
                                    <div className='flex items-center bg-neutral-100 border border-neutral-300 rounded-xl overflow-hidden'>
                                        <button 
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className='p-3 hover:bg-neutral-200 text-neutral-700 transition-colors'
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className='px-4 text-xs font-bold text-neutral-900'>{quantity}</span>
                                        <button 
                                            onClick={() => setQuantity(quantity + 1)}
                                            className='p-3 hover:bg-neutral-200 text-neutral-700 transition-colors'
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={() => {
                                            if (onAddToCart) {
                                                onAddToCart(quickViewProduct, selectedSize, quantity);
                                            }
                                            setQuickViewProduct(null);
                                        }}
                                        className='flex-1 bg-neutral-950 text-white py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 shadow-xl'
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

export default Category;