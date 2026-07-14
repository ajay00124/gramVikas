import React, { useState } from 'react';

const Login = ({ onLogin, onNavigateToRegister, onNavigateToForgotPassword }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock authentication - in a real app, validate credentials against backend
        if (email && password) {
            onLogin();
        } else {
            alert('Please enter both email and password.');
        }
    };

    return (
        <div className="bg-slate-50 font-sans text-slate-900 min-h-screen flex justify-center">
            <div className="relative flex h-full min-h-screen w-full max-w-[430px] flex-col bg-slate-50 overflow-x-hidden shadow-2xl">
                <div className="h-12 w-full"></div>

                {/* Header */}
                <div className="flex items-center p-6 pb-2 justify-between">
                    <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1">Login</h2>
                    <div className="flex items-center justify-end">
                        <button
                            onClick={onNavigateToRegister}
                            className="text-green-500 text-base font-semibold leading-normal tracking-wide hover:text-green-600 transition-colors">
                            Register
                        </button>
                    </div>
                </div>

                {/* Welcome Text */}
                <div className="px-6 pt-8 pb-4">
                    <h1 className="text-slate-900 tracking-tight text-[32px] font-bold leading-tight">Welcome Back</h1>
                    <p className="text-slate-500 text-base font-normal leading-normal mt-2">Log in to your account to continue</p>
                </div>

                {/* Lock Icon */}
                <div className="px-6 py-8 flex justify-center">
                    <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                        </svg>
                    </div>
                </div>

                {/* Form Elements */}
                <div className="flex flex-col gap-5 px-6 py-3">
                    <label className="flex flex-col w-full">
                        <p className="text-slate-600 text-sm font-medium leading-normal pb-2 px-1">Email or Mobile Number</p>
                        <div className="relative">
                            <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                            <input
                                className="form-input flex w-full rounded-2xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-green-500/20 border border-slate-200 bg-white h-14 placeholder:text-slate-400 pl-12 pr-4 text-base font-normal transition-all shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]"
                                placeholder="name@example.com"
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </label>
                    <label className="flex flex-col w-full">
                        <p className="text-slate-600 text-sm font-medium leading-normal pb-2 px-1">Password</p>
                        <div className="flex w-full items-stretch rounded-2xl overflow-hidden border border-slate-200 bg-white focus-within:ring-2 focus-within:ring-green-500/20 transition-all shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
                            <div className="flex items-center justify-center pl-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="text-slate-400 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                className="form-input flex w-full min-w-0 flex-1 border-0 bg-transparent h-14 placeholder:text-slate-400 px-3 text-base font-normal focus:ring-0 focus:outline-none"
                                placeholder="Enter password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button className="text-slate-400 flex items-center justify-center px-4 hover:text-green-500 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    </label>
                </div>

                {/* Forgot Password */}
                <div className="px-6 flex justify-end">
                    <button
                        onClick={onNavigateToForgotPassword}
                        className="text-green-500 text-sm font-semibold hover:underline"
                    >
                        Forgot Password?
                    </button>
                </div>

                {/* Login Button */}
                <div className="px-6 py-8 mt-4">
                    <button
                        onClick={handleLogin}
                        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-500/20 transition-all active:scale-[0.98]">
                        Log In
                    </button>
                </div>

                {/* Divider */}
                <div className="px-6 flex items-center gap-4 py-4">
                    <div className="h-px bg-slate-200 flex-1"></div>
                    <span className="text-slate-400 text-sm font-medium">Or continue with</span>
                    <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                {/* Social Login */}
                <div className="px-6 flex gap-4 pb-8">
                    <button className="flex-1 flex items-center justify-center h-14 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
                        <img alt="Google" className="w-5 h-5 mr-2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1valD4oggfn0_EqupbIXNj9JR1mSXgZvvKdttQL2BtcnLusiYx8wnJ1tfNEDJKIj-uJMgxGzRd6L747yOlRSYOyPBs67scFNahmSuobsrmDBcQ_DRzYErwCOBPGz2mLkXqcqncJaZ6A_d4krApmHIPXzElIAc84rUSNhxhzOw0EBer-mQYRjawIBwo_n76wlyKQjKLdt9sShK7HGnuzIGjeUKa1UKdCPX58BIAbcVOttkox1ao-M7IGZyL37E7HDtsxcJRUXPqVs" />
                        <span className="font-medium text-slate-700">Google</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center h-14 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 24 184.5 15.6 235.9c-8.1 48-1.3 147.9 53.3 227.6 18.4 26.8 40 54.6 62.6 54.6 23.6 0 29.7-14.2 58-14.2 29.3 0 34.3 14.2 59 14.2 22.4 0 46-29.2 60.4-53.6 17-28.5 22.8-56.5 23-57.5-1.5-.7-52.9-19.3-53.2-88.3zM250.7 82.5c22.8-27.5 35.8-63.1 31.6-98.8-31 1.2-69.5 20.6-92.4 48.2-18.5 22.4-33.8 59-28.9 93.6 34.5 2.6 70.3-17.6 89.7-43z" /></svg>
                        <span className="font-medium text-slate-700">Apple</span>
                    </button>
                </div>

                {/* Biometric Footer */}
                <div className="mt-auto px-6 pb-12 flex flex-col items-center">
                    <div className="bg-green-100 p-3 rounded-full mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <p className="text-slate-400 text-[10px] text-center uppercase tracking-[0.2em] font-bold">Biometric Login Available</p>
                </div>

                <div className="h-8 w-full"></div>
            </div>
        </div>
    );
};

export default Login;
