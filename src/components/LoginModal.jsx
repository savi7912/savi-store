import React, { useState } from 'react';
import { X, User, Lock, Mail, Sparkles, ArrowRight } from 'lucide-react';

const LoginModal = ({ isOpen, onClose }) => {
    const [isSignup, setIsSignup] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const actionText = isSignup ? 'Account Created Successfully! 🎉' : 'Login Successful! Welcome Back ✨';
        setSuccessMessage(actionText);
        setTimeout(() => {
            setSuccessMessage('');
            onClose();
        }, 2000);
    };

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in text-neutral-900'>
            <div className='relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 border border-neutral-100 overflow-hidden'>
                
                {/* Close Button */}
                <button 
                    onClick={onClose} 
                    className='absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors'
                >
                    <X size={18} />
                </button>

                {/* Header */}
                <div className='text-center mb-8'>
                    <div className='w-14 h-14 bg-neutral-950 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl'>
                        <User size={26} />
                    </div>
                    <h2 className='text-2xl font-black text-neutral-950'>
                        {isSignup ? 'Create Account' : 'Welcome Back'}
                    </h2>
                    <p className='text-xs text-neutral-500 mt-1 font-light'>
                        {isSignup ? 'Join our luxury fashion inner circle today' : 'Sign in to access your wishlist & orders'}
                    </p>
                </div>

                {successMessage ? (
                    <div className='bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-center text-xs font-bold animate-bounce'>
                        {successMessage}
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className='space-y-4'>
                        
                        {isSignup && (
                            <div>
                                <label className='block text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-bold mb-1.5'>Full Name</label>
                                <div className='relative flex items-center'>
                                    <User className='absolute left-3.5 w-4 h-4 text-neutral-400' />
                                    <input 
                                        type='text' 
                                        required 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder='John Doe' 
                                        className='w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-xs focus:outline-none focus:border-neutral-950 font-medium' 
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className='block text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-bold mb-1.5'>Email Address</label>
                            <div className='relative flex items-center'>
                                <Mail className='absolute left-3.5 w-4 h-4 text-neutral-400' />
                                <input 
                                    type='email' 
                                    required 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='name@example.com' 
                                    className='w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-xs focus:outline-none focus:border-neutral-950 font-medium' 
                                />
                            </div>
                        </div>

                        <div>
                            <label className='block text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-bold mb-1.5'>Password</label>
                            <div className='relative flex items-center'>
                                <Lock className='absolute left-3.5 w-4 h-4 text-neutral-400' />
                                <input 
                                    type='password' 
                                    required 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder='••••••••' 
                                    className='w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-xs focus:outline-none focus:border-neutral-950 font-medium' 
                                />
                            </div>
                        </div>

                        <button 
                            type='submit' 
                            className='w-full bg-neutral-950 text-white py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors shadow-xl flex items-center justify-center gap-2 mt-2'
                        >
                            <span>{isSignup ? 'Sign Up' : 'Sign In'}</span>
                            <ArrowRight size={14} />
                        </button>
                    </form>
                )}

                {/* Switch between Login and Signup */}
                <div className='mt-6 text-center border-t border-neutral-100 pt-6'>
                    <p className='text-xs text-neutral-500 font-light'>
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <button 
                            type='button'
                            onClick={() => setIsSignup(!isSignup)}
                            className='font-bold text-neutral-950 underline hover:text-amber-600 transition-colors ml-1'
                        >
                            {isSignup ? 'Sign In' : 'Create One'}
                        </button>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default LoginModal;