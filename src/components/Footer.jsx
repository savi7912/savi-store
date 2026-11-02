import React, { useState } from 'react';
import { Mail, MapPin, Phone, Heart, X, Sparkles } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
    const [modalContent, setModalContent] = useState(null);

    const handleQuickLinkClick = (linkName) => {
        if (linkName === 'About Us') {
            setModalContent({
                title: 'About Our House',
                text: 'Founded in 2026, FASHION® represents the pinnacle of contemporary luxury and minimalist architectural design, delivering uncompromised quality worldwide.'
            });
        } else if (linkName === 'Contact Us') {
            setModalContent({
                title: 'Customer Concierge',
                text: 'Reach out to our 24/7 support team at support@fashionstore.com or call us directly at +1 (234) 567-8900 for personalized assistance.'
            });
        } else if (linkName === 'Size Guide') {
            setModalContent({
                title: 'International Size Guide',
                text: 'We use standard US/EU sizing across all apparel, footwear, and accessories. Visit individual product quick-views to check specific dimensions.'
            });
        } else if (linkName === "FAQ's") {
            setModalContent({
                title: 'Frequently Asked Questions',
                text: 'Q: How long does shipping take? A: Standard global delivery takes 3-5 business days. Q: What is your return policy? A: We offer 30-day hassle-free returns.'
            });
        }
    };

    const quickLinks = ['About Us', 'Contact Us', 'Size Guide', "FAQ's"];
    const categories = [
        { name: "Men's Fashion", target: 'products' },
        { name: "Women's Wear", target: 'collection' },
        { name: "Accessories", target: 'collection' },
        { name: "Limited Deals", target: 'deals' }
    ];
    
    const socialIcons = [
        { icon: FaFacebook, href: 'https://facebook.com' },
        { icon: FaTwitter, href: 'https://twitter.com' },
        { icon: FaInstagram, href: 'https://instagram.com' },
        { icon: FaYoutube, href: 'https://youtube.com' },
    ];

    return (
        <footer className='bg-neutral-900 text-neutral-300 pt-16 pb-8 border-t border-neutral-800 relative' id='footer'>
            <div className='container mx-auto px-4 md:px-8 lg:px-16'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12'>
                    
                    {/* Brand Info */}
                    <div>
                        <h2 className='text-xl font-extrabold text-white tracking-wider mb-3'>
                            FASHION<span className='text-xs align-top ml-0.5 text-amber-400'>®</span>
                        </h2>
                        <p className='text-neutral-400 text-xs leading-relaxed mb-4 font-light'>
                            Crafting premium contemporary apparel and timeless essentials designed for the modern lifestyle.
                        </p>
                        <div className='flex gap-2.5'>
                            {socialIcons.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='bg-neutral-800 p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors duration-200'
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links with Modal triggers */}
                    <div>
                        <h3 className='text-sm font-bold text-white mb-4 uppercase tracking-wider'>Quick Links</h3>
                        <ul className='space-y-2.5'>
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <button
                                        onClick={() => handleQuickLinkClick(link)}
                                        className='text-xs text-neutral-400 hover:text-white transition-colors duration-200 font-light text-left'
                                    >
                                        {link}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories with smooth scrolling */}
                    <div>
                        <h3 className='text-sm font-bold text-white mb-4 uppercase tracking-wider'>Collections</h3>
                        <ul className='space-y-2.5'>
                            {categories.map((cat, idx) => (
                                <li key={idx}>
                                    <a
                                        href={`#${cat.target}`}
                                        className='text-xs text-neutral-400 hover:text-white transition-colors duration-200 font-light'
                                    >
                                        {cat.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className='text-sm font-bold text-white mb-4 uppercase tracking-wider'>Contact Us</h3>
                        <ul className='space-y-3'>
                            <li className='flex items-start gap-2.5'>
                                <MapPin size={15} className='text-neutral-400 mt-0.5 flex-shrink-0' />
                                <span className='text-neutral-400 text-xs font-light'>
                                    123 Fashion Street, New York, NY
                                </span>
                            </li>
                            <li className='flex items-start gap-2.5'>
                                <Phone size={15} className='text-neutral-400 mt-0.5 flex-shrink-0' />
                                <span className='text-neutral-400 text-xs font-light'>
                                    +1 (234) 567-8900
                                </span>
                            </li>
                            <li className='flex items-start gap-2.5'>
                                <Mail size={15} className='text-neutral-400 mt-0.5 flex-shrink-0' />
                                <span className='text-neutral-400 text-xs font-light'>
                                    support@fashionstore.com
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter & Bottom Bar */}
                <div className='border-t border-neutral-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-6'>
                    <p className='text-neutral-500 text-xs font-light'>
                        © 2026 FASHION®. All rights reserved.
                    </p>
                    <div className='flex items-center gap-2 text-neutral-400 text-xs font-light'>
                        <span>Designed with</span>
                        <Heart size={13} className='text-red-500 fill-red-500' />
                        <span>for fashion enthusiasts</span>
                    </div>
                </div>
            </div>

            {/* --- POPUP MODAL FOR QUICK LINKS --- */}
            {modalContent && (
                <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in text-neutral-900'>
                    <div className='relative bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-neutral-200'>
                        <button 
                            onClick={() => setModalContent(null)}
                            className='absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors'
                        >
                            <X size={18} />
                        </button>
                        <div className='flex items-center gap-2.5 mb-3'>
                            <Sparkles size={18} className='text-amber-600' />
                            <h3 className='text-xl font-bold text-neutral-950'>{modalContent.title}</h3>
                        </div>
                        <p className='text-xs text-neutral-600 leading-relaxed font-light'>
                            {modalContent.text}
                        </p>
                    </div>
                </div>
            )}
        </footer>
    );
};

export default Footer;