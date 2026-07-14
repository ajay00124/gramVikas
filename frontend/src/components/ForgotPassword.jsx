import React, { useState } from 'react';

const ForgotPassword = ({ onBackToLogin }) => {
    const [identifier, setIdentifier] = useState('');

    const handleSendLink = (e) => {
        e.preventDefault();
        if (identifier) {
            alert(`Password recovery link sent to ${identifier}`);
            onBackToLogin(); // Optional: instantly return or wait for user to click back
        } else {
            alert('Please enter your email or mobile number.');
        }
    };

    return (
        <div className="bg-[#f8fafc] font-sans text-slate-900 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-[400px] bg-white min-h-[812px] rounded-[3rem] shadow-2xl overflow-hidden relative border-[8px] border-slate-200 flex flex-col">

                {/* Header */}
                <div className="pt-12 px-8 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-slate-900">Forgot Password</h1>
                    <button
                        onClick={onBackToLogin}
                        className="text-green-500 font-semibold hover:opacity-80 transition-opacity"
                    >
                        Login
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 px-8 pt-10">
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Recover Password</h2>
                    <p className="text-slate-500 text-base leading-relaxed mb-10">
                        Enter your email or mobile number to receive a reset link
                    </p>

                    {/* Key Icon */}
                    <div className="flex justify-center mb-12">
                        <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center shadow-inner">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-slate-700 font-medium mb-2 text-sm">Email or Mobile Number</label>
                            <div className="relative">
                                <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                                <input
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                                    placeholder="name@example.com"
                                    type="text"
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleSendLink}
                            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-[0_10px_25px_-5px_rgba(34,197,94,0.3)] transition-all active:scale-[0.98] mt-4"
                        >
                            Send Link
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="relative my-10 flex items-center">
                        <div className="flex-grow border-t border-slate-200"></div>
                        <span className="flex-shrink mx-4 text-slate-400 text-sm font-medium">Or continue with</span>
                        <div className="flex-grow border-t border-slate-200"></div>
                    </div>

                    {/* Social Buttons */}
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 py-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors">
                            <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1valD4oggfn0_EqupbIXNj9JR1mSXgZvvKdttQL2BtcnLusiYx8wnJ1tfNEDJKIj-uJMgxGzRd6L747yOlRSYOyPBs67scFNahmSuobsrmDBcQ_DRzYErwCOBPGz2mLkXqcqncJaZ6A_d4krApmHIPXzElIAc84rUSNhxhzOw0EBer-mQYRjawIBwo_n76wlyKQjKLdt9sShK7HGnuzIGjeUKa1UKdCPX58BIAbcVOttkox1ao-M7IGZyL37E7HDtsxcJRUXPqVs" />
                            <span className="font-semibold text-slate-700">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 py-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-900" viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 24 184.5 15.6 235.9c-8.1 48-1.3 147.9 53.3 227.6 18.4 26.8 40 54.6 62.6 54.6 23.6 0 29.7-14.2 58-14.2 29.3 0 34.3 14.2 59 14.2 22.4 0 46-29.2 60.4-53.6 17-28.5 22.8-56.5 23-57.5-1.5-.7-52.9-19.3-53.2-88.3zM250.7 82.5c22.8-27.5 35.8-63.1 31.6-98.8-31 1.2-69.5 20.6-92.4 48.2-18.5 22.4-33.8 59-28.9 93.6 34.5 2.6 70.3-17.6 89.7-43z" /></svg>
                            <span className="font-semibold text-slate-700">Apple</span>
                        </button>
                    </div>
                </div>

                {/* Footer Biometric */}
                <div className="pb-10 pt-4 flex flex-col items-center">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-3 cursor-pointer hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
                        Biometric Login Available
                    </p>
                </div>

                {/* Bottom Bar indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-200 rounded-full"></div>
            </div>
        </div>
    );
};

export default ForgotPassword;
