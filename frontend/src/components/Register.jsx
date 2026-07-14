import React, { useState } from 'react';

const Register = ({ onBackToLogin, onRegisterSuccess }) => {
    const [formData, setFormData] = useState({
        mobile: '',
        email: '',
        password: '',
        confirmPassword: '',
        language: '',
        location: '',
        agreedToTerms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleRegister = (e) => {
        e.preventDefault();

        // Basic validation mock
        if (!formData.mobile || !formData.password) {
            alert('Please fill in required fields.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        if (!formData.agreedToTerms) {
            alert('You must agree to the Terms of Service.');
            return;
        }

        // Simulating successful registration -> redirecting to verification
        onRegisterSuccess(formData.email);
    };

    return (
        <div className="bg-[#F8FAFC] font-sans text-slate-900 min-h-screen flex justify-center">
            <div className="relative flex h-full min-h-screen w-full flex-col max-w-[430px] mx-auto overflow-x-hidden pb-10 shadow-2xl">

                {/* Header */}
                <div className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-[#F8FAFC]/90 backdrop-blur-md z-10">
                    <button
                        onClick={onBackToLogin}
                        className="text-slate-900 flex items-center justify-center h-10 w-10 shrink-0 cursor-pointer hover:bg-slate-200 rounded-full transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Register</h2>
                </div>

                {/* Progress Indicators */}
                <div className="flex w-full flex-row items-center justify-center gap-3 py-4">
                    <div className="h-1.5 w-12 rounded-full bg-green-500"></div>
                    <div className="h-1.5 w-12 rounded-full bg-slate-200"></div>
                </div>

                {/* Title */}
                <div className="px-6 pt-4 pb-2">
                    <h1 className="text-slate-900 tracking-tight text-3xl font-bold leading-tight">Create your account</h1>
                    <p className="text-slate-500 text-base font-normal leading-normal mt-2">Join our community and start your journey today.</p>
                </div>

                {/* Form */}
                <div className="flex flex-col gap-4 px-6 py-6">
                    <label className="flex flex-col w-full">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Mobile Number</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                            </div>
                            <input
                                className="form-input w-full border-none bg-transparent p-0 focus:ring-0 text-base placeholder:text-slate-400 focus:outline-none"
                                placeholder="+91 00000 00000"
                                type="tel"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                            />
                        </div>
                    </label>

                    <label className="flex flex-col w-full">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Email Address</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                            </div>
                            <input
                                className="form-input w-full border-none bg-transparent p-0 focus:ring-0 text-base placeholder:text-slate-400 focus:outline-none"
                                placeholder="name@example.com"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </label>

                    <label className="flex flex-col w-full">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Password</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                className="form-input w-full border-none bg-transparent p-0 focus:ring-0 text-base placeholder:text-slate-400 focus:outline-none"
                                placeholder="••••••••"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </label>

                    <label className="flex flex-col w-full">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Confirm Password</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                className="form-input w-full border-none bg-transparent p-0 focus:ring-0 text-base placeholder:text-slate-400 focus:outline-none"
                                placeholder="••••••••"
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>
                    </label>

                    <label className="flex flex-col w-full relative">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Preferred Language</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <select
                                className="form-select w-full border-none bg-transparent p-0 focus:ring-0 text-base focus:outline-none pr-8 appearance-none"
                                name="language"
                                value={formData.language}
                                onChange={handleChange}
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2322C55E'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                    backgroundRepeat: 'no-repeat',
                                    backgroundPosition: 'right 0rem center',
                                    backgroundSize: '1.25em'
                                }}
                            >
                                <option disabled value="">Select your language</option>
                                <option value="english">English</option>
                                <option value="hindi">Hindi (हिन्दी)</option>
                                <option value="telugu">Telugu (తెలుగు)</option>
                                <option value="tamil">Tamil (தமிழ்)</option>
                            </select>
                        </div>
                    </label>

                    <label className="flex flex-col w-full">
                        <span className="text-slate-700 text-sm font-semibold pb-2 px-1">Location (City/Village)</span>
                        <div className="flex w-full rounded-2xl border-none bg-[#F1F5F9] focus-within:ring-2 focus-within:ring-green-500/20 h-16 items-center px-4 transition-all">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-500 shrink-0 mr-3 shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                className="form-input w-full border-none bg-transparent p-0 focus:ring-0 text-base placeholder:text-slate-400 focus:outline-none"
                                placeholder="City or Village Name"
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>
                    </label>

                    <div className="flex items-start gap-3 px-1 py-2">
                        <div className="relative flex items-center h-5 mt-0.5">
                            <input
                                className="h-5 w-5 rounded border-slate-300 text-green-500 focus:ring-green-500/20 cursor-pointer"
                                type="checkbox"
                                name="agreedToTerms"
                                checked={formData.agreedToTerms}
                                onChange={handleChange}
                            />
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            By creating an account, you agree to our <span className="text-green-500 font-semibold cursor-pointer">Terms of Service</span> and <span className="text-green-500 font-semibold cursor-pointer">Privacy Policy</span>.
                        </p>
                    </div>

                    <div className="pt-4">
                        <button
                            onClick={handleRegister}
                            className="w-full bg-green-500 hover:brightness-110 text-white font-bold py-4 rounded-2xl text-lg shadow-xl shadow-green-500/20 transition-all active:scale-[0.98]">
                            Create Account
                        </button>
                        <div className="mt-6 text-center">
                            <p className="text-slate-500 text-sm">
                                Already have an account? <span onClick={onBackToLogin} className="text-green-500 font-bold cursor-pointer hover:underline">Log In</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
