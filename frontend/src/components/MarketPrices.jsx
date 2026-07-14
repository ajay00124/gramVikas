import React from 'react';
import { TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';

const MarketPrices = () => {
    const prices = [
        { crop: 'Wheat', price: '2,400', trend: 'up', change: '+₹50' },
        { crop: 'Rice (Paddy)', price: '2,900', trend: 'up', change: '+₹120' },
        { crop: 'Soybean', price: '4,500', trend: 'down', change: '-₹30' },
        { crop: 'Cotton', price: '7,100', trend: 'up', change: '+₹200' },
    ];

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-green-50">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <IndianRupee className="text-green-600 mr-2" size={24} />
                Mandi Prices Today
            </h3>

            <div className="space-y-3">
                {prices.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 hover:bg-green-50 rounded-xl transition-colors">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3 text-green-700 font-bold shrink-0">
                                {item.crop.charAt(0)}
                            </div>
                            <span className="font-semibold text-gray-800">{item.crop}</span>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-gray-900 flex items-center justify-end">
                                ₹{item.price} <span className="text-xs text-gray-500 ml-1">/q</span>
                            </p>
                            <p className={`text-xs font-semibold flex items-center justify-end ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                                {item.trend === 'up' ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                                {item.change}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MarketPrices;
