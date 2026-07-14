import React, { useState, useRef, useEffect } from 'react';
import { Leaf, Mic, Home, Info, Sprout, ShieldAlert, IndianRupee, Globe, ChevronDown } from 'lucide-react';
import CropDisease from './components/CropDisease';
import SchemeAssistant from './components/SchemeAssistant';
import Emergency from './components/Emergency';
import Weather from './components/Weather';
import MarketPrices from './components/MarketPrices';
import Login from './components/Login';
import Register from './components/Register';
import Verification from './components/Verification';
import Success from './components/Success';
import ForgotPassword from './components/ForgotPassword';
import CultivationAdvice from './components/CultivationAdvice';
import { useLanguage } from './context/LanguageContext';

// South Indian languages only
const SOUTH_INDIAN_LANGUAGES = [
    { code: 'english', label: 'English', native: 'English', flag: '🌐' },
    { code: 'telugu', label: 'Telugu', native: 'తెలుగు', flag: '🏛️' },
    { code: 'tamil', label: 'Tamil', native: 'தமிழ்', flag: '🏛️' },
    { code: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ', flag: '🏛️' },
    { code: 'malayalam', label: 'Malayalam', native: 'മലയാളം', flag: '🏛️' },
    { code: 'tulu', label: 'Tulu', native: 'ತುಳು', flag: '🏛️' },
];

// Language Selector Dropdown Component
const LanguageSelector = () => {
    const { lang, setLanguage } = useLanguage();
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const currentLang = SOUTH_INDIAN_LANGUAGES.find(l => l.code === lang) || SOUTH_INDIAN_LANGUAGES[0];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm"
                title="Select Language"
            >
                <Globe size={14} />
                <span className="max-w-[60px] truncate">{currentLang.native}</span>
                <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute right-0 top-10 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden min-w-[170px] animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="p-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 pb-1">South Indian Languages</p>
                        {SOUTH_INDIAN_LANGUAGES.map(l => (
                            <button
                                key={l.code}
                                onClick={() => { setLanguage(l.code); setOpen(false); }}
                                className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all
                                    ${lang === l.code
                                        ? 'bg-green-50 text-green-700 font-bold'
                                        : 'text-gray-700 hover:bg-gray-50 font-medium'}`}
                            >
                                <span className="text-base">{l.flag}</span>
                                <div className="flex flex-col leading-tight">
                                    <span className="text-xs font-bold">{l.native}</span>
                                    <span className="text-[10px] text-gray-400">{l.label}</span>
                                </div>
                                {lang === l.code && <span className="ml-auto text-green-500">✓</span>}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authStep, setAuthStep] = useState('login');
    const [registeredEmail, setRegisteredEmail] = useState('');
    const [activeTab, setActiveTab] = useState('home');
    const { t } = useLanguage();

    const renderHeader = (title, icon, bgClass = 'bg-gradient-to-r from-green-700 to-green-600') => (
        <header className={`${bgClass} text-white p-5 shadow-sm rounded-b-3xl mb-6`}>
            <div className="max-w-md mx-auto flex items-center justify-between">
                <h1 className="text-2xl font-bold flex items-center tracking-tight">
                    {icon && <span className="mr-3 bg-white/20 p-2 rounded-xl">{icon}</span>}
                    {title}
                </h1>
                <div className="flex items-center gap-2">
                    <LanguageSelector />
                    <button onClick={() => setActiveTab('info')} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm">
                        <Info size={20} />
                    </button>
                </div>
            </div>
        </header>
    );

    return (
        <>
            {!isAuthenticated ? (
                authStep === 'login' ? (
                    <Login
                        onLogin={() => setIsAuthenticated(true)}
                        onNavigateToRegister={() => setAuthStep('register')}
                        onNavigateToForgotPassword={() => setAuthStep('forgot-password')}
                    />
                ) : authStep === 'register' ? (
                    <Register
                        onBackToLogin={() => setAuthStep('login')}
                        onRegisterSuccess={(email) => {
                            setRegisteredEmail(email || 'user@example.com');
                            setAuthStep('verification');
                        }}
                    />
                ) : authStep === 'forgot-password' ? (
                    <ForgotPassword
                        onBackToLogin={() => setAuthStep('login')}
                    />
                ) : authStep === 'verification' ? (
                    <Verification
                        email={registeredEmail}
                        onBackToRegister={() => setAuthStep('register')}
                        onVerificationSuccess={() => setAuthStep('success')}
                    />
                ) : (
                    <Success
                        onGetStarted={() => {
                            setAuthStep('login');
                            setIsAuthenticated(true);
                        }}
                    />
                )
            ) : (
                <div className="min-h-screen bg-[#F7FBF7] pb-24 font-sans selection:bg-green-200">
                    <main className="max-w-md mx-auto">

                        {/* Home Tab */}
                        {activeTab === 'home' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                {/* Hero Section */}
                                <div className="relative bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white p-6 rounded-b-[40px] shadow-lg mb-8 overflow-hidden">
                                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-32 h-32 bg-yellow-300 opacity-20 rounded-full blur-2xl"></div>

                                    <div className="relative z-10">
                                        <div className="flex justify-end mb-3">
                                            <LanguageSelector />
                                        </div>
                                        <div className="flex justify-between items-start mt-2">
                                            <div>
                                                <h2 className="text-sm font-medium text-green-100 uppercase tracking-wider mb-1">Welcome back</h2>
                                                <h1 className="text-3xl font-extrabold tracking-tight mb-2">
                                                    {t('welcome')} <span className="text-yellow-400">☀️</span>
                                                </h1>
                                                <p className="text-green-50 text-sm">{t('welcomeSub')}</p>
                                            </div>
                                            <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/20">
                                                <Sprout size={32} className="text-white drop-shadow-md" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="px-4">
                                    <Weather />

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <button
                                            onClick={() => setActiveTab('crop')}
                                            className="bg-white hover:bg-green-50 border border-green-100 p-5 rounded-3xl flex flex-col items-start transition-all shadow-sm active:scale-95 group">
                                            <div className="bg-green-100/80 text-green-700 p-3 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                                                <Leaf size={28} />
                                            </div>
                                            <span className="text-lg font-bold text-gray-800 leading-tight">Crop<br />Health</span>
                                        </button>

                                        <button
                                            onClick={() => setActiveTab('cultivation')}
                                            className="bg-white hover:bg-yellow-50 border border-yellow-100 p-5 rounded-3xl flex flex-col items-start transition-all shadow-sm active:scale-95 group">
                                            <div className="bg-yellow-100/80 text-yellow-700 p-3 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                                                <Sprout size={28} />
                                            </div>
                                            <span className="text-lg font-bold text-gray-800 leading-tight">Cultivation<br />Advice</span>
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 mb-6">
                                        <button
                                            onClick={() => setActiveTab('voice')}
                                            className="bg-white hover:bg-blue-50 border border-blue-100 p-5 rounded-3xl flex flex-row items-center gap-4 transition-all shadow-sm active:scale-95 group w-full">
                                            <div className="bg-blue-100/80 text-blue-700 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                                                <Mic size={28} />
                                            </div>
                                            <span className="text-lg font-bold text-gray-800 leading-tight">Government Schemes</span>
                                        </button>

                                        <MarketPrices />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Cultivation Tab */}
                        {activeTab === 'cultivation' && (
                            <div className="animate-in fade-in duration-300">
                                {renderHeader(t('cultivationAdvice'), <Sprout size={24} />, 'bg-gradient-to-r from-yellow-600 to-orange-500')}
                                <div className="px-4">
                                    <CultivationAdvice />
                                </div>
                            </div>
                        )}

                        {/* Crop Tab */}
                        {activeTab === 'crop' && (
                            <div className="animate-in fade-in duration-300">
                                {renderHeader(t('cropDoctor'), <Leaf size={24} />)}
                                <div className="px-4">
                                    <CropDisease />
                                </div>
                            </div>
                        )}

                        {/* Market Tab */}
                        {activeTab === 'market' && (
                            <div className="animate-in fade-in duration-300">
                                {renderHeader(t('marketPrices'), <IndianRupee size={24} />)}
                                <div className="px-4">
                                    <MarketPrices />
                                </div>
                            </div>
                        )}

                        {/* Voice / Schemes Tab */}
                        {activeTab === 'voice' && (
                            <div className="animate-in fade-in duration-300">
                                {renderHeader(t('schemeAssistant'), <Mic size={24} />)}
                                <div className="px-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 160px)' }}>
                                    <SchemeAssistant />
                                </div>
                            </div>
                        )}

                        {/* Emergency Tab */}
                        {activeTab === 'emergency' && (
                            <div className="animate-in fade-in duration-300">
                                <header className="bg-gradient-to-r from-red-600 to-red-500 text-white p-5 shadow-sm rounded-b-3xl mb-6">
                                    <div className="max-w-md mx-auto flex items-center justify-between">
                                        <h1 className="text-2xl font-bold flex items-center tracking-tight">
                                            <span className="mr-3 bg-white/20 p-2 rounded-xl"><ShieldAlert size={24} /></span>
                                            {t('sosEmergency')}
                                        </h1>
                                        <LanguageSelector />
                                    </div>
                                </header>
                                <div className="px-4">
                                    <Emergency />
                                </div>
                            </div>
                        )}

                        {/* Info Tab */}
                        {activeTab === 'info' && (
                            <div className="animate-in fade-in zoom-in-95 duration-300 px-4 mt-8">
                                <div className="bg-white p-8 rounded-3xl shadow-sm border border-green-100">
                                    <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mb-6 mx-auto">
                                        <Sprout size={32} />
                                    </div>
                                    <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Gramvikash</h2>
                                    <p className="text-gray-600 mb-6 text-center leading-relaxed">
                                        A modern AI-powered rural assistance platform bridging the technology gap for farmers.
                                    </p>
                                    <ul className="space-y-4 mb-8">
                                        <li className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <Leaf className="text-green-500 mr-3" size={20} /> AI Crop Disease Detection
                                        </li>
                                        <li className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <Mic className="text-blue-500 mr-3" size={20} /> Vernacular Voice Assistant
                                        </li>
                                        <li className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <IndianRupee className="text-yellow-600 mr-3" size={20} /> Live Mandi Prices
                                        </li>
                                        <li className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <ShieldAlert className="text-red-500 mr-3" size={20} /> 1-Click SOS Hospital Finder
                                        </li>
                                    </ul>
                                    <p className="text-sm text-center text-gray-400 font-medium">Version 2.0 (Premium UI)</p>
                                    <button onClick={() => setActiveTab('home')} className="mt-6 w-full py-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-2xl transition-colors">
                                        {t('backHome')}
                                    </button>
                                </div>
                            </div>
                        )}
                    </main>

                    {/* Bottom Navigation */}
                    <nav className="fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] pb-safe z-50">
                        <div className="max-w-md mx-auto flex justify-between px-6 py-3">
                            <button
                                onClick={() => setActiveTab('home')}
                                className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${activeTab === 'home' ? 'text-green-700 bg-green-50 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                                <Home size={22} className={activeTab === 'home' ? 'fill-green-100' : ''} />
                                <span className="text-[10px] font-bold mt-1">{t('home')}</span>
                            </button>

                            <button
                                onClick={() => setActiveTab('crop')}
                                className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${activeTab === 'crop' ? 'text-green-700 bg-green-50 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                                <Leaf size={22} className={activeTab === 'crop' ? 'fill-green-100' : ''} />
                                <span className="text-[10px] font-bold mt-1">{t('crops')}</span>
                            </button>

                            <button
                                onClick={() => setActiveTab('market')}
                                className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${activeTab === 'market' ? 'text-green-700 bg-green-50 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                                <IndianRupee size={22} />
                                <span className="text-[10px] font-bold mt-1">{t('market')}</span>
                            </button>

                            <button
                                onClick={() => setActiveTab('voice')}
                                className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${activeTab === 'voice' ? 'text-blue-700 bg-blue-50 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                                <Mic size={22} className={activeTab === 'voice' ? 'fill-blue-100' : ''} />
                                <span className="text-[10px] font-bold mt-1">{t('voice')}</span>
                            </button>

                            <button
                                onClick={() => setActiveTab('emergency')}
                                className={`flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all ${activeTab === 'emergency' ? 'text-red-600 bg-red-50 scale-110 shadow-sm' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                                <ShieldAlert size={22} className={activeTab === 'emergency' ? 'fill-red-100' : ''} />
                                <span className="text-[10px] font-bold mt-1">{t('sos')}</span>
                            </button>

                            <button
                                onClick={() => setIsAuthenticated(false)}
                                className="flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-all text-gray-400 hover:text-gray-600 hover:bg-gray-50">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-[22px] w-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span className="text-[10px] font-bold mt-1">{t('logout')}</span>
                            </button>
                        </div>
                    </nav>
                </div>
            )}
        </>
    );
}

export default App;
