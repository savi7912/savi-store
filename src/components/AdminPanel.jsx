import React, { useState } from 'react';
import { ShieldCheck, Lock, User, CheckCircle, X } from 'lucide-react';

const AdminPanel = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [error, setError] = useState('');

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

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md'>
            <div className='relative bg-white border border-neutral-200 rounded-3xl p-8 max-w-md w-full shadow-2xl'>
                {onClose && (
                    <button onClick={onClose} className='absolute top-5 right-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200'>
                        <X size={20} />
                    </button>
                )}

                <div className='text-center mb-6'>
                    <ShieldCheck size={40} className='mx-auto text-amber-600 mb-2' />
                    <h2 className='text-2xl font-extrabold text-neutral-950'>Admin Portal</h2>
                    <p className='text-xs text-neutral-500 mt-1'>Two-Step Validation Security</p>
                </div>

                {error && (
                    <div className='bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl mb-4 font-medium text-center'>
                        {error}
                    </div>
                )}

                {!isAuthenticated ? (
                    <div>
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
                                    Verify & Login
                                </button>
                            </form>
                        )}
                    </div>
                ) : (
                    <div className='text-center py-6 space-y-4'>
                        <CheckCircle size={50} className='mx-auto text-emerald-600' />
                        <h3 className='text-xl font-bold text-neutral-950'>Admin Access Granted!</h3>
                        <p className='text-xs text-neutral-600'>Two-step validation successfully pass ho chuki hai.</p>
                        <button 
                            onClick={onClose}
                            className='px-6 py-2.5 bg-neutral-950 text-white rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors'
                        >
                            Close Panel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;