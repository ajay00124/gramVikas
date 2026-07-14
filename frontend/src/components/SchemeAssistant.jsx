import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Loader2, ExternalLink, Search, ChevronDown, IndianRupee, Leaf, Droplets, BarChart2, Shield, Sun, Tractor } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// ─── BCP47 map ───────────────────────────────────────────────────────────────
const LANG_BCP47 = {
    english: 'en-IN', telugu: 'te-IN', tamil: 'ta-IN',
    kannada: 'kn-IN', malayalam: 'ml-IN', tulu: 'kn-IN',
    hindi: 'hi-IN', marathi: 'mr-IN', gujarati: 'gu-IN',
    punjabi: 'pa-IN', odia: 'or-IN', bengali: 'bn-IN',
};

// ─── CENTRAL GOVERNMENT SCHEMES ──────────────────────────────────────────────
const CENTRAL_SCHEMES = [
    {
        id: 'pm-kisan',
        name: 'PM Kisan Samman Nidhi',
        icon: <IndianRupee size={20} />,
        color: 'green',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: '₹6,000/year (3 instalments of ₹2,000)',
        eligibility: 'Small & marginal farmers with cultivable land',
        description: 'Direct income support of ₹6,000 per year to eligible farmer families, transferred directly to their bank accounts in three equal instalments.',
        applyUrl: 'https://pmkisan.gov.in',
        tag: 'Income Support',
    },
    {
        id: 'pm-fasal-bima',
        name: 'PM Fasal Bima Yojana',
        icon: <Shield size={20} />,
        color: 'blue',
        ministry: 'Agriculture Insurance Company of India',
        benefit: 'Crop insurance at very low premium (2% Kharif, 1.5% Rabi)',
        eligibility: 'All farmers growing notified crops',
        description: 'Comprehensive crop insurance covering losses due to natural calamities, pests and diseases at minimal premium from farmers.',
        applyUrl: 'https://pmfby.gov.in',
        tag: 'Crop Insurance',
    },
    {
        id: 'kisan-credit-card',
        name: 'Kisan Credit Card (KCC)',
        icon: <IndianRupee size={20} />,
        color: 'purple',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: 'Credit up to ₹3 lakh at 4% interest (with subsidy)',
        eligibility: 'All farmers, tenant farmers, and SHGs',
        description: 'Provides farmers with timely credit for agriculture & allied activities, post-harvest expenses and personal needs at subsidized interest rates.',
        applyUrl: 'https://www.nabard.org/content1.aspx?id=572',
        tag: 'Credit / Loan',
    },
    {
        id: 'pm-krishi-sinchai',
        name: 'PM Krishi Sinchai Yojana',
        icon: <Droplets size={20} />,
        color: 'cyan',
        ministry: 'Ministry of Jal Shakti',
        benefit: 'Subsidy for micro-irrigation (drip/sprinkler)',
        eligibility: 'Individual farmers, SHGs, cooperatives',
        description: '"Har Khet Ko Pani, More Crop Per Drop" — promotes irrigation efficiency through drip, sprinkler and micro-irrigation with government subsidy.',
        applyUrl: 'https://pmksy.gov.in',
        tag: 'Irrigation',
    },
    {
        id: 'soil-health-card',
        name: 'Soil Health Card Scheme',
        icon: <Leaf size={20} />,
        color: 'amber',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: 'Free soil testing & fertilizer recommendations',
        eligibility: 'All farmers across India',
        description: 'Provides farmers with a soil health card every 2 years showing nutrient status and recommendations to improve soil productivity.',
        applyUrl: 'https://soilhealth.dac.gov.in',
        tag: 'Soil & Fertilizer',
    },
    {
        id: 'enam',
        name: 'e-NAM (National Agriculture Market)',
        icon: <BarChart2 size={20} />,
        color: 'orange',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: 'Better price discovery & online trading of produce',
        eligibility: 'Farmers in states with e-NAM mandis',
        description: 'Online trading portal connecting agricultural mandis nationwide. Farmers can sell produce to buyers across the country for better prices.',
        applyUrl: 'https://enam.gov.in',
        tag: 'Market Access',
    },
    {
        id: 'rkvy',
        name: 'Rashtriya Krishi Vikas Yojana (RKVY)',
        icon: <Tractor size={20} />,
        color: 'green',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: 'Grants for farm machinery, infrastructure & training',
        eligibility: 'Farmers, FPOs, agri-entrepreneurs',
        description: 'Provides financial assistance to states for holistic development of agriculture — includes farm mechanisation, agri-infrastructure and start-up grants.',
        applyUrl: 'https://rkvy.nic.in',
        tag: 'Farm Development',
    },
    {
        id: 'pm-aasha',
        name: 'PM-AASHA (Price Support)',
        icon: <IndianRupee size={20} />,
        color: 'red',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: 'MSP assured for oilseeds, pulses & copra',
        eligibility: 'Farmers growing oilseeds, pulses, copra',
        description: 'Ensures farmers get Minimum Support Price for their produce. Includes Price Support Scheme (PSS) and Price Deficiency Payment Scheme (PDPS).',
        applyUrl: 'https://agricoop.nic.in',
        tag: 'Price Support',
    },
    {
        id: 'agri-infra-fund',
        name: 'Agriculture Infrastructure Fund',
        icon: <Sun size={20} />,
        color: 'yellow',
        ministry: 'Ministry of Agriculture & Farmers Welfare',
        benefit: '₹1 lakh crore financing with 3% interest subvention',
        eligibility: 'FPOs, PACS, Agri-startups, Cooperatives',
        description: 'Medium-long term debt financing for investment in post-harvest management, farm-gate infrastructure, cold chains and processing facilities.',
        applyUrl: 'https://agriinfra.dac.gov.in',
        tag: 'Infrastructure',
    },
];

// ─── STATE SCHEMES ────────────────────────────────────────────────────────────
const STATE_SCHEMES = {
    'Andhra Pradesh': [
        { id: 'ap-rythu', name: 'YSR Rythu Bharosa', benefit: '₹13,500/year per farmer family', eligibility: 'All farmers in AP', description: 'Investment support to all farmer families including tenant farmers and agricultural labourers at ₹13,500 per year.', applyUrl: 'https://rythubharosa.ap.gov.in', tag: 'Income Support' },
        { id: 'ap-free-power', name: 'Free Power to Agricultural Pumps', benefit: 'Free electricity for farm pumps (9 hrs/day)', eligibility: 'All farmers with agricultural pumps in AP', description: 'Free power supply to all agricultural pumpsets up to 9 hours per day to reduce cultivation costs.', applyUrl: 'https://apeasternpower.com', tag: 'Power Support' },
        { id: 'ap-jagananna', name: 'Jagananna Jeevitha Krushiparisaramulu', benefit: 'Free crop seeds and agricultural inputs', eligibility: 'Small & marginal farmers in AP', description: 'Provides quality seeds, fertilizers and plant protection materials at subsidized or free rates to small and marginal farmers.', applyUrl: 'https://www.ap.gov.in/programs/', tag: 'Farm Inputs' },
    ],
    'Telangana': [
        { id: 'ts-rythu-bandhu', name: 'Rythu Bandhu (Farm Investment Support)', benefit: '₹10,000/acre/season (₹20,000/year)', eligibility: 'Land owning farmers in Telangana', description: 'Investment support of ₹10,000 per acre per season provided to farmers before crop season for agricultural inputs.', applyUrl: 'https://rythubandhu.telangana.gov.in', tag: 'Income Support' },
        { id: 'ts-rythu-bima', name: 'Rythu Bima (Farmer Life Insurance)', benefit: '₹5 lakh life insurance, premium paid by state', eligibility: 'Farmers aged 18–59 in Telangana', description: 'State-funded life insurance scheme providing ₹5 lakh cover to farmer families. Premium fully borne by the state government.', applyUrl: 'https://rythubima.telangana.gov.in', tag: 'Insurance' },
        { id: 'ts-free-power', name: 'Free Agriculture Power (24×7)', benefit: 'Free 24×7 power to agricultural sector', eligibility: 'All farmers with electric pumpsets in Telangana', description: 'Round-the-clock free electricity supply to the agricultural sector, eliminating electricity cost for farmers.', applyUrl: 'https://tssouthernpower.com', tag: 'Power Support' },
    ],
    'Tamil Nadu': [
        { id: 'tn-magalir-urimai', name: 'Magalir Urimai Thittam', benefit: '₹1,000/month to women-headed households', eligibility: 'Women from low-income farmer families in TN', description: 'Monthly financial assistance of ₹1,000 to women heads of farming households to strengthen rural women economically.', applyUrl: 'https://www.tn.gov.in/scheme/data_view/6789', tag: 'Women Support' },
        { id: 'tn-free-borewells', name: 'Chief Minister\'s Free Borewell Scheme', benefit: 'Free borewell drilling for small farmers', eligibility: 'Small & marginal farmers in TN', description: 'Free borewell drilling and pump installation for small and marginal farmers in drought-prone areas of Tamil Nadu.', applyUrl: 'https://www.tn.gov.in', tag: 'Irrigation' },
        { id: 'tn-nirapara', name: 'Nirapara (Paddy Procurement)', benefit: 'MSP + ₹200 bonus per quintal for paddy', eligibility: 'Paddy farmers in Tamil Nadu', description: 'Tamil Nadu government procures paddy at MSP plus an additional bonus of ₹200 per quintal through TNCSC.', applyUrl: 'https://www.tncsc.tn.gov.in', tag: 'Price Support' },
    ],
    'Karnataka': [
        { id: 'ka-raitha-siri', name: 'Raitha Siri (Farmer Income Support)', benefit: '₹2,000/quintal incentive for millets', eligibility: 'Millet farmers in Karnataka', description: 'Incentive price support for ragi, jowar, bajra and other millet farmers to encourage millet cultivation.', applyUrl: 'https://raitamitra.kar.nic.in', tag: 'Price Support' },
        { id: 'ka-krishi-bhagya', name: 'Krishi Bhagya Scheme', benefit: 'Subsidy on farm ponds & micro-irrigation', eligibility: 'Farmers in rain-fed areas of Karnataka', description: 'Construction of farm ponds, dug wells, and micro-irrigation systems with government subsidy for rain-fed area farmers.', applyUrl: 'https://krishibhagya.in', tag: 'Irrigation' },
        { id: 'ka-bhoomi', name: 'Bhoomi (Online Land Records)', benefit: 'Instant RTC & mutation records online', eligibility: 'All farmers/land owners in Karnataka', description: 'Digital access to land records (RTC, mutation, survey records) enabling farmers to get legal documents online anytime.', applyUrl: 'https://landrecords.karnataka.gov.in', tag: 'Land Records' },
    ],
    'Kerala': [
        { id: 'kl-karshaka-pension', name: 'Karshaka Pension (Farmer Pension)', benefit: '₹1,600/month pension for farmers', eligibility: 'Farmers aged 60+ who farmed for 10+ years in Kerala', description: 'Monthly pension of ₹1,600 for senior farmers above 60 years who have been engaged in farming for at least 10 years.', applyUrl: 'https://keralaagriculture.gov.in', tag: 'Pension' },
        { id: 'kl-subhiksha-keralam', name: 'Subhiksha Keralam', benefit: 'Subsidy for vegetable cultivation in home gardens', eligibility: 'All households in Kerala', description: 'Promotes kitchen gardens and vegetable cultivation with free saplings, seeds, and technical assistance.', applyUrl: 'https://keralaagriculture.gov.in/subhiksha-keralam', tag: 'Home Farming' },
        { id: 'kl-rashtriya-krishi', name: 'Kerala Karshaka Kshemasuary', benefit: 'Medical insurance & accident cover for farmers', eligibility: 'Registered farmers and agricultural workers in Kerala', description: 'Comprehensive welfare scheme providing health insurance, accident compensation and scholarship for farmers\' children.', applyUrl: 'https://keralaagriculture.gov.in', tag: 'Welfare' },
    ],
    'Maharashtra': [
        { id: 'mh-magel-tyala-shetat', name: 'Magel Tyala Shetat Talave', benefit: 'Free farm pond construction', eligibility: 'Farmers in drought-prone districts of Maharashtra', description: 'Water conservation scheme providing free farm ponds to every farmer who applies, to store rain water for irrigation.', applyUrl: 'https://mahadbt.maharashtra.gov.in', tag: 'Water Conservation' },
        { id: 'mh-gopinath-munde', name: 'Gopinath Munde Farmer Accident Insurance', benefit: '₹2 lakh accident insurance for farmers', eligibility: 'All farmers aged 10–75 in Maharashtra', description: 'Accident insurance providing ₹2 lakh compensation for accidental death and disability of any member of a farm family.', applyUrl: 'https://mahadbt.maharashtra.gov.in', tag: 'Insurance' },
    ],
};

// ─── Color helpers ───────────────────────────────────────────────────────────
const colorMap = {
    green: { bg: 'bg-green-50', border: 'border-green-200', icon: 'bg-green-100 text-green-700', badge: 'bg-green-100 text-green-700', btn: 'bg-green-600 hover:bg-green-700' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'bg-blue-100 text-blue-700', badge: 'bg-blue-100 text-blue-700', btn: 'bg-blue-600 hover:bg-blue-700' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', icon: 'bg-purple-100 text-purple-700', badge: 'bg-purple-100 text-purple-700', btn: 'bg-purple-600 hover:bg-purple-700' },
    cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', icon: 'bg-cyan-100 text-cyan-700', badge: 'bg-cyan-100 text-cyan-700', btn: 'bg-cyan-600 hover:bg-cyan-700' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'bg-amber-100 text-amber-700', badge: 'bg-amber-100 text-amber-700', btn: 'bg-amber-600 hover:bg-amber-700' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'bg-orange-100 text-orange-700', badge: 'bg-orange-100 text-orange-700', btn: 'bg-orange-600 hover:bg-orange-700' },
    red: { bg: 'bg-red-50', border: 'border-red-200', icon: 'bg-red-100 text-red-700', badge: 'bg-red-100 text-red-700', btn: 'bg-red-600 hover:bg-red-700' },
    yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', icon: 'bg-yellow-100 text-yellow-700', badge: 'bg-yellow-100 text-yellow-700', btn: 'bg-yellow-500 hover:bg-yellow-600' },
};
const COLORS = ['green', 'blue', 'purple', 'cyan', 'amber', 'orange', 'red', 'yellow'];

// ─── SchemeCard ──────────────────────────────────────────────────────────────
const SchemeCard = ({ scheme, colorKey, onSpeak, speakingId, loadingId }) => {
    const { t } = useLanguage();
    const c = colorMap[colorKey] || colorMap.green;
    const isSpeaking = speakingId === scheme.id;
    const isLoading = loadingId === scheme.id;

    const speakText = `${scheme.name}. ${scheme.description} ${t('schemeBenefit')}: ${scheme.benefit}. ${t('schemeEligibility')}: ${scheme.eligibility}.`;

    return (
        <div className={`rounded-2xl border ${c.border} ${c.bg} p-4 shadow-sm mb-4 transition-all hover:shadow-md`}>
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                    <div className={`p-2 rounded-xl ${c.icon} flex-shrink-0`}>{scheme.icon || <Leaf size={20} />}</div>
                    <div>
                        <h3 className="font-bold text-gray-800 text-sm leading-tight">{scheme.name}</h3>
                        {scheme.ministry && <p className="text-[10px] text-gray-500 mt-0.5">{scheme.ministry}</p>}
                    </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full flex-shrink-0 ml-2 ${c.badge}`}>{scheme.tag}</span>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-600 leading-relaxed mb-3">{scheme.description}</p>

            {/* Benefit & Eligibility */}
            <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-white/70 rounded-xl p-2.5">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Benefit</p>
                    <p className="text-xs font-semibold text-gray-700">{scheme.benefit}</p>
                </div>
                <div className="bg-white/70 rounded-xl p-2.5">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Eligibility</p>
                    <p className="text-xs font-semibold text-gray-700">{scheme.eligibility}</p>
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
                {/* Apply button */}
                <a
                    href={scheme.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-bold transition-all active:scale-95 shadow-sm ${c.btn}`}
                >
                    <ExternalLink size={13} />
                    Apply Now
                </a>

                {/* Speaker button */}
                <button
                    onClick={() => onSpeak(scheme.id, speakText)}
                    disabled={isLoading}
                    title="Read aloud"
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all active:scale-95
            ${isSpeaking
                            ? 'bg-green-100 border-green-300 text-green-700 animate-pulse'
                            : isLoading
                                ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-wait'
                                : 'bg-white border-gray-200 text-gray-500 hover:border-green-300 hover:text-green-600'}`}
                >
                    {isLoading
                        ? <Loader2 size={15} className="animate-spin" />
                        : isSpeaking
                            ? <VolumeX size={15} />
                            : <Volume2 size={15} />}
                </button>
            </div>
        </div>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const SchemeAssistant = () => {
    const { lang } = useLanguage();
    const [activeTab, setActiveTab] = useState('central'); // 'central' | 'state'
    const [selectedState, setSelectedState] = useState('Andhra Pradesh');
    const [search, setSearch] = useState('');
    const [stateDropdownOpen, setStateDropdownOpen] = useState(false);
    const { speak, stop, speakingId, loadingId } = useTTS();

    const states = Object.keys(STATE_SCHEMES);
    const langLabel = lang.charAt(0).toUpperCase() + lang.slice(1);

    // Filter schemes by search
    const filterSchemes = (list) =>
        list.filter(s =>
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.description.toLowerCase().includes(search.toLowerCase()) ||
            s.tag.toLowerCase().includes(search.toLowerCase())
        );

    const centralFiltered = filterSchemes(CENTRAL_SCHEMES);
    const stateFiltered = filterSchemes(STATE_SCHEMES[selectedState] || []);

    return (
        <div className="pb-4">
            {/* Speaker language indicator */}
            <div className="flex items-center justify-between mb-4 px-1">
                <p className="text-xs text-gray-500">
                    🔊 Audio in <span className="font-bold text-green-700">{langLabel}</span>
                </p>
                {speakingId && (
                    <button onClick={stop} className="text-xs text-red-500 font-semibold flex items-center gap-1 bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
                        <VolumeX size={12} /> Stop Speaking
                    </button>
                )}
            </div>

            {/* Search bar */}
            <div className="relative mb-4">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search schemes..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-300 bg-white shadow-sm"
                />
            </div>

            {/* Tab switcher */}
            <div className="flex bg-gray-100 rounded-2xl p-1 mb-5">
                <button
                    onClick={() => setActiveTab('central')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'central' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}
                >
                    🏛️ Central Govt
                </button>
                <button
                    onClick={() => setActiveTab('state')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'state' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500'}`}
                >
                    🗺️ State Govt
                </button>
            </div>

            {/* ── CENTRAL SCHEMES ── */}
            {activeTab === 'central' && (
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-extrabold text-gray-700">Central Government Schemes</h2>
                        <span className="text-xs text-gray-400 font-semibold">{centralFiltered.length} schemes</span>
                    </div>
                    {centralFiltered.length === 0
                        ? <p className="text-center text-gray-400 text-sm py-8">No schemes found for "{search}"</p>
                        : centralFiltered.map((s, i) => (
                            <SchemeCard
                                key={s.id}
                                scheme={s}
                                colorKey={s.color || COLORS[i % COLORS.length]}
                                onSpeak={speakScheme}
                                speakingId={speakingId}
                                loadingId={loadingId}
                            />
                        ))
                    }
                </div>
            )}

            {/* ── STATE SCHEMES ── */}
            {activeTab === 'state' && (
                <div>
                    {/* State selector */}
                    <div className="relative mb-4">
                        <button
                            onClick={() => setStateDropdownOpen(v => !v)}
                            className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:border-blue-300 transition-all"
                        >
                            <span>🗺️ {selectedState}</span>
                            <ChevronDown size={16} className={`transition-transform ${stateDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {stateDropdownOpen && (
                            <div className="absolute z-40 top-14 left-0 right-0 bg-white border border-gray-100 rounded-2xl shadow-xl overflow-hidden">
                                <div className="max-h-48 overflow-y-auto p-1">
                                    {states.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => { setSelectedState(s); setStateDropdownOpen(false); }}
                                            className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${selectedState === s ? 'bg-blue-50 text-blue-700 font-bold' : 'text-gray-700 hover:bg-gray-50'}`}
                                        >
                                            {selectedState === s ? '✓ ' : ''}{s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-sm font-extrabold text-gray-700">{selectedState} Schemes</h2>
                        <span className="text-xs text-gray-400 font-semibold">{stateFiltered.length} schemes</span>
                    </div>

                    {stateFiltered.length === 0
                        ? <p className="text-center text-gray-400 text-sm py-8">No schemes found{search ? ` for "${search}"` : ''}</p>
                        : stateFiltered.map((s, i) => (
                            <SchemeCard
                                key={s.id}
                                scheme={{ ...s, icon: <Leaf size={20} /> }}
                                colorKey={COLORS[i % COLORS.length]}
                                onSpeak={speakScheme}
                                speakingId={speakingId}
                                loadingId={loadingId}
                            />
                        ))
                    }

                    {/* Disclaimer */}
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3 mt-2">
                        <p className="text-[10px] text-blue-600 leading-relaxed">
                            📌 <strong>Note:</strong> State schemes may vary by district. Always verify eligibility at your local Agriculture office or the official state portal before applying.
                        </p>
                    </div>
                </div>
            )}

            {/* Central Disclaimer */}
            {activeTab === 'central' && (
                <div className="bg-green-50 border border-green-100 rounded-2xl p-3 mt-2">
                    <p className="text-[10px] text-green-700 leading-relaxed">
                        📌 Clicking <strong>Apply Now</strong> will open the official government website in a new tab. Ensure you have your Aadhaar, bank passbook and land records ready.
                    </p>
                </div>
            )}
        </div>
    );
};

export default SchemeAssistant;
