import React, { useState } from 'react';
import { Sprout, Sun, Droplets, ShieldCheck, ThermometerSun, Search, Info, MessageSquare, Mic, Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import VoiceAssistant from './VoiceAssistant';
import { useTTS } from '../hooks/useTTS';

const CultivationAdvice = () => {
    const { t, lang } = useLanguage();
    const [activeSection, setActiveSection] = useState('summer');
    const { speak, speakingId, loadingId } = useTTS();

    const summerGuidelines = [
        {
            id: 'mango-tips',
            crop: 'Mango',
            tips: [
                'Irrigate immediately after fruit set (4-6 drippers per tree).',
                'Water for 2 hours daily during extreme heat.',
                'Spray Neem oil or Imidacloprid for pest control.',
                'Clear basins and stir soil lightly for aeration.'
            ],
            icon: <Sun className="text-orange-500" size={20} />
        },
        {
            id: 'pulses-tips',
            crop: 'Pulses (Moong/Urad)',
            tips: [
                'Central gov focus for summer to boost income.',
                'Use certified seeds for better yield.',
                'Monitor for whitefly during flowering stage.'
            ],
            icon: <Sprout className="text-green-500" size={20} />
        }
    ];

    const stateSchemes = {
        telugu: 'Rythu Bandhu (TS) & Rythu Bharosa (AP) provide investment support for summer inputs.',
        english: 'States provide subsidies for drip irrigation under PMKSY.',
        id: 'state-scheme'
    };

    const centralSchemeText = 'Self-reliance in horticulture by 2026. Subsidies for high-demand crops.';

    return (
        <div className="space-y-6">
            {/* Quick Suggestions Cards */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-yellow-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sun size={60} className="text-yellow-500 animate-spin-slow" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <ThermometerSun className="text-orange-600 mr-2" size={24} />
                    {t('summerTips')}
                </h3>

                <div className="space-y-4">
                    {summerGuidelines.map((item, idx) => (
                        <div key={idx} className="bg-orange-50/50 rounded-2xl p-4 border border-orange-100">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    {item.icon}
                                    <span className="font-bold text-gray-800">{item.crop}</span>
                                </div>
                                <button
                                    onClick={() => speak(item.id, `${item.crop} tips. ${item.tips.join('. ')}`)}
                                    className={`p-1.5 rounded-xl transition-all ${speakingId === item.id ? 'bg-orange-200 text-orange-700' : 'bg-orange-100 text-orange-600'}`}
                                >
                                    {loadingId === item.id ? <Loader2 size={16} className="animate-spin" /> : speakingId === item.id ? <VolumeX size={16} /> : <Volume2 size={16} />}
                                </button>
                            </div>
                            <ul className="text-xs text-gray-600 space-y-1.5 ml-2">
                                {item.tips.map((tip, i) => (
                                    <li key={i} className="flex items-start gap-1.5">
                                        <div className="w-1 h-1 bg-orange-400 rounded-full mt-1.5" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive AI Agent Section */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-50">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <MessageSquare className="text-green-600 mr-2" size={24} />
                    {t('cultivationAdvice')}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                    Ask our AI agent about planting, maintenance, or soil health based on official guidelines.
                </p>

                {/* Reusing VoiceAssistant interface or a tailored version */}
                <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-2">
                    <VoiceAssistant />
                </div>
            </div>

            {/* Guidelines & Support */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100 relative group">
                    <button
                        onClick={() => speak('state-guideline', lang === 'telugu' ? stateSchemes.telugu : stateSchemes.english)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-blue-100 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        {loadingId === 'state-guideline' ? <Loader2 size={14} className="animate-spin" /> : speakingId === 'state-guideline' ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                    <div className="bg-blue-100 w-10 h-10 rounded-2xl flex items-center justify-center mb-3 text-blue-700">
                        <Droplets size={20} />
                    </div>
                    <h4 className="font-bold text-gray-800 text-sm mb-1">{t('stateGuidelines')}</h4>
                    <p className="text-[10px] text-gray-500 leading-relaxed italic">
                        {lang === 'telugu' ? stateSchemes.telugu : stateSchemes.english}
                    </p>
                </div>
                <div className="bg-green-50 p-4 rounded-3xl border border-green-100 relative group">
                    <button
                        onClick={() => speak('central-guideline', centralSchemeText)}
                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-green-100 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        {loadingId === 'central-guideline' ? <Loader2 size={14} className="animate-spin" /> : speakingId === 'central-guideline' ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                    <div className="bg-green-100 w-10 h-10 rounded-2xl flex items-center justify-center mb-3 text-green-700">
                        <ShieldCheck size={20} />
                    </div>
                    <h4 className="font-bold text-gray-800 text-sm mb-1">{t('centralGuidelines')}</h4>
                    <p className="text-[10px] text-gray-500 leading-relaxed italic">
                        {centralSchemeText}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CultivationAdvice;
