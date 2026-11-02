import React, { useState } from 'react';
import { ShieldCheck, Lock, User, CheckCircle, X, Plus, Trash2, Package, DollarSign, Users } from 'lucide-react';

const AdminPanel = ({ onClose, products, setProducts }) => {
    const [step, setStep] = useState(1);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [error, setError] = useState('');

    // Naya product add karne ke liye states
    const [newTitle, setNewTitle] = useState('');
    const [newPrice, setNewPrice] = useState('');
    const [newCategory, setNewCategory] = useState('');

    // Step 1: Username & Password Verification
    const handleLoginSubmit = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'savi123') {
            setError('');
            setStep(2); // Two-step validation ke agle step par jana (PIN)
        } else {
            setError('Galat username ya password hai!');
        }
    };

    // Step 2: Two-step validation (Security PIN)
    const handleOtpSubmit = (e) => {
        e.preventDefault();
        if (otpCode === '7890') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Galat verification code hai!');
        }
    };

    // Product Add karne ka function
    const handleAddProduct = (e) => {
        e.preventDefault();
        if (!newTitle || !newPrice) return;
        
        const newProd = {
            id: Date.now(),
            title: newTitle,
            price: newPrice,
            category: newCategory || 'Luxury',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'
        };

        if (setProducts) {
            setProducts([newProd, ...products]);
        }
        setNewTitle('');
        setNewPrice('');
        setNewCategory('');
        alert('Product successfully add ho gaya!');
    };

    // Product Delete karne ka function
    const handleDeleteProduct = (id) => {
        if (setProducts) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md'>
            <div className='relative bg-white border border-neutral-200 rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto'>
                {onClose && (
                    <button onClick={onClose} className='absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200'>
                        <X size={20} />
                    </button>
                )}

                {!isAuthenticated ? (
                    <div className='max-w-md mx-auto py-4'>
                        <div className='text-center mb-6'>
                            <ShieldCheck size={40} className='mx-auto text-amber-600 mb-2' />
                            <h2 className='text-2xl font-extrabold text-neutral-950'>Admin Security Portal</h2>
                            <p className='text-xs text-neutral-500 mt-1'>Two-Step Validation Protected Area</p>
                        </div>

                        {error && (
                            <div className='bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl mb-4 font-medium text-center'>
                                {error}
                            </div>
                        )}

                        {step === 1 ? (
                            <form onSubmit={handleLoginSubmit} className='space-y-4'>
                                <div>
                                    <label className='text-[10px] uppercase font-mono tracking-widest text-neutral-600 font-bold block mb-1'>Username</label>
                                    <div className='flex items-center bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2.5'>
                                        <User size={16} className='text-neutral-400 mr-2' />
                                        <input 
                                            type="text" 
                                            placeholder="admin" 
                                            value={username} 
                                            onChange={(e) => setUsername(e.target.value)}
                                            className='bg-transparent w-full text-xs outline-none text-neutral-900 font-medium'
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className='text-[10px] uppercase font-mono tracking-widest text-neutral-600 font-bold block mb-1'>Password</label>
                                    <div className='flex items-center bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2.5'>
                                        <Lock size={16} className='text-neutral-400 mr-2' />
                                        <input 
                                            type="password" 
                                            placeholder="savi123" 
                                            value={password} 
                                            onChange={(e) => setPassword(e.target.value)}
                                            className='bg-transparent w-full text-xs outline-none text-neutral-900 font-medium'
                                            required
                                        />
                                    </div>
                                </div>

                                <button type='submit' className='w-full bg-neutral-950 text-white py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-neutral-800 transition-colors shadow-lg'>
                                    Next: Security PIN ➔
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleOtpSubmit} className='space-y-4'>
                                <div className='bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-900 mb-2'>
                                    <span className='font-bold'>Demo PIN:</span> <strong className='underline'>7890</strong> enter karein.
                                </div>
                                <div>
                                    <label className='text-[10px] uppercase font-mono tracking-widest text-neutral-600 font-bold block mb-1'>Step 2: Enter PIN (7890)</label>
                                    <input 
                                        type="password" 
                                        placeholder="7890" 
                                        value={otpCode} 
                                        onChange={(e) => setOtpCode(e.target.value)}
                                        className='bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2.5 w-full text-xs outline-none text-neutral-900 font-medium text-center tracking-widest'
                                        required
                                    />
                                </div>

                                <button type='submit' className='w-full bg-neutral-950 text-white py-3 rounded-xl text-xs font-extrabold uppercase tracking-widest hover:bg-neutral-800 transition-colors shadow-lg'>
                                    Verify & Access Dashboard
                                </button>
                            </form>
                        )}
                    </div>
                ) : (
                    <div>
                        {/* Header & Stats */}
                        <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-neutral-200 pb-4 mb-6 gap-4'>
                            <div>
                                <div className='flex items-center gap-2'>
                                    <CheckCircle size={20} className='text-emerald-600' />
                                    <h2 className='text-xl font-extrabold text-neutral-950'>Admin Dashboard</h2>
                                </div>
                                <p className='text-xs text-neutral-500 mt-0.5'>Manage inventory, products & store settings</p>
                            </div>
                            <button 
                                onClick={() => { setIsAuthenticated(false); setStep(1); setPassword(''); setOtpCode(''); }}
                                className='px-4 py-2 bg-neutral-100 text-neutral-800 rounded-xl text-xs font-bold hover:bg-neutral-200 transition-colors'
                            >
                                Logout
                            </button>
                        </div>

                        {/* Quick Stats Grid */}
                        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
                            <div className='bg-neutral-50 border border-neutral-200 p-4 rounded-2xl flex items-center gap-3'>
                                <Package className='text-amber-600' size={24} />
                                <div>
                                    <p className='text-[10px] uppercase tracking-wider text-neutral-500 font-bold'>Total Products</p>
                                    <h4 className='text-lg font-extrabold text-neutral-900'>{products ? products.length : 0}</h4>
                                </div>
                            </div>
                            <div className='bg-neutral-50 border border-neutral-200 p-4 rounded-2xl flex items-center gap-3'>
                                <DollarSign className='text-emerald-600' size={24} />
                                <div>
                                    <p className='text-[10px] uppercase tracking-wider text-neutral-500 font-bold'>Store Revenue</p>
                                    <h4 className='text-lg font-extrabold text-neutral-900'>$24,500</h4>
                                </div>
                            </div>
                            <div className='bg-neutral-50 border border-neutral-200 p-4 rounded-2xl flex items-center gap-3'>
                                <Users className='text-blue-600' size={24} />
                                <div>
                                    <p className='text-[10px] uppercase tracking-wider text-neutral-500 font-bold'>Active Users</p>
                                    <h4 className='text-lg font-extrabold text-neutral-900'>1,240</h4>
                                </div>
                            </div>
                        </div>

                        {/* Add Product Form */}
                        <div className='bg-neutral-50 border border-neutral-200 p-5 rounded-2xl mb-6'>
                            <h3 className='text-xs uppercase font-mono tracking-widest font-bold text-neutral-800 mb-3'>Add New Product to Store</h3>
                            <form onSubmit={handleAddProduct} className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                                <input 
                                    type="text" 
                                    placeholder="Product Name" 
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    className='bg-white border border-neutral-300 rounded-xl px-3 py-2 text-xs outline-none font-medium'
                                    required
                                />
                                <input 
                                    type="text" 
                                    placeholder="Price (e.g. $290)" 
                                    value={newPrice}
                                    onChange={(e) => setNewPrice(e.target.value)}
                                    className='bg-white border border-neutral-300 rounded-xl px-3 py-2 text-xs outline-none font-medium'
                                    required
                                />
                                <button type='submit' className='bg-neutral-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider py-2 flex items-center justify-center gap-1 hover:bg-neutral-800 transition-colors'>
                                    <Plus size={16} /> Add Product
                                </button>
                            </form>
                        </div>

                        {/* Product Management List */}
                        <div>
                            <h3 className='text-xs uppercase font-mono tracking-widest font-bold text-neutral-800 mb-3'>Existing Inventory Management</h3>
                            <div className='max-h-48 overflow-y-auto space-y-2 pr-1'>
                                {products && products.map((prod) => (
                                    <div key={prod.id} className='flex items-center justify-between bg-white border border-neutral-200 p-3 rounded-xl'>
                                        <div className='flex items-center gap-3'>
                                            <img src={prod.image} alt={prod.title} className='w-10 h-10 object-cover rounded-lg' />
                                            <div>
                                                <h4 className='text-xs font-bold text-neutral-900'>{prod.title}</h4>
                                                <p className='text-[10px] text-neutral-500 font-mono'>{prod.price}</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => handleDeleteProduct(prod.id)}
                                            className='p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                                            title='Delete Product'
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;