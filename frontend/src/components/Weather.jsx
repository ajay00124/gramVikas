import React, { useState, useEffect, useCallback } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, MapPin, Loader2, AlertCircle, RefreshCw, Eye, Thermometer, Gauge } from 'lucide-react';

const API_KEY = 'bd05253ee6d6b8d3e731d226ac18ded8';

const getWeatherIcon = (main, size = 56) => {
    const lower = main?.toLowerCase() || '';
    if (lower.includes('thunder')) return <CloudLightning size={size} className="text-yellow-500" />;
    if (lower.includes('rain') || lower.includes('drizzle')) return <CloudRain size={size} className="text-blue-400" />;
    if (lower.includes('snow')) return <CloudSnow size={size} className="text-blue-200" />;
    if (lower.includes('cloud')) return <Cloud size={size} className="text-gray-400" />;
    if (lower.includes('mist') || lower.includes('haze') || lower.includes('fog')) return <Cloud size={size} className="text-gray-300" />;
    return <Sun size={size} className="text-yellow-400" />;
};

const getBg = (main) => {
    const lower = main?.toLowerCase() || '';
    if (lower.includes('thunder')) return 'from-slate-600 to-purple-700';
    if (lower.includes('rain') || lower.includes('drizzle')) return 'from-blue-500 to-blue-700';
    if (lower.includes('snow')) return 'from-blue-200 to-blue-400';
    if (lower.includes('cloud')) return 'from-slate-400 to-blue-500';
    return 'from-orange-400 via-amber-400 to-yellow-400';
};

// Format 5-day forecast (one entry per day from 3-hour list)
const parseForecast = (list) => {
    const days = {};
    list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toLocaleDateString('en-IN', { weekday: 'short' });
        if (!days[day]) {
            days[day] = { day, temp: Math.round(item.main.temp), icon: item.weather[0].main, count: 1 };
        } else {
            days[day].temp = Math.round((days[day].temp * days[day].count + item.main.temp) / (days[day].count + 1));
            days[day].count++;
        }
    });
    return Object.values(days).slice(1, 6); // skip today, show next 5
};

const Weather = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [locationName, setLocationName] = useState('');

    const fetchWeatherByCoords = useCallback(async (lat, lon) => {
        setLoading(true);
        setError(null);
        try {
            const [currentRes, forecastRes] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
            ]);

            if (!currentRes.ok) throw new Error(`Weather API error: ${currentRes.status}`);
            const current = await currentRes.json();
            const forecastData = await forecastRes.json();

            setWeather(current);
            setForecast(parseForecast(forecastData.list));
            setLocationName(`${current.name}, ${current.sys.country}`);
        } catch (err) {
            console.error('Weather fetch error:', err);
            setError('Failed to load weather. Check your internet connection.');
        } finally {
            setLoading(false);
        }
    }, []);

    const getLocation = useCallback(() => {
        setLoading(true);
        setError(null);
        if (!navigator.geolocation) {
            // Fallback: use IP-based location via OpenWeatherMap
            fetch(`https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${API_KEY}&units=metric`)
                .then(r => r.json()).then(d => {
                    fetchWeatherByCoords(d.coord.lat, d.coord.lon);
                }).catch(() => setError('Location not available.'));
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {
                fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
            },
            async (err) => {
                console.warn('GPS denied, trying IP geolocation:', err);
                // Try IP-based geolocation fallback
                try {
                    const ipRes = await fetch('https://ipapi.co/json/');
                    const ipData = await ipRes.json();
                    if (ipData.latitude && ipData.longitude) {
                        fetchWeatherByCoords(ipData.latitude, ipData.longitude);
                    } else {
                        throw new Error('No IP location');
                    }
                } catch {
                    // Last resort: Delhi
                    fetchWeatherByCoords(28.6139, 77.2090);
                }
            },
            { timeout: 8000, maximumAge: 300000 }
        );
    }, [fetchWeatherByCoords]);

    useEffect(() => {
        getLocation();
    }, [getLocation]);

    const main = weather?.weather?.[0]?.main || '';
    const bgGrad = getBg(main);

    if (loading) return (
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-green-50 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <div className="bg-yellow-100 p-2 rounded-xl mr-3"><Sun className="text-yellow-600" size={20} /></div>
                Live Weather
            </h3>
            <div className="flex flex-col items-center justify-center h-44 bg-gradient-to-br from-blue-50 to-sky-100 rounded-3xl space-y-3">
                <Loader2 className="animate-spin text-blue-500" size={36} />
                <p className="text-sm text-blue-600 font-semibold">📍 Getting your location...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-green-50 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <div className="bg-yellow-100 p-2 rounded-xl mr-3"><Sun className="text-yellow-600" size={20} /></div>
                Live Weather
            </h3>
            <div className="flex flex-col items-center justify-center h-44 bg-red-50 rounded-3xl text-red-500">
                <AlertCircle size={32} className="mb-2" />
                <p className="text-sm font-medium text-center px-4">{error}</p>
                <button onClick={getLocation} className="mt-3 px-5 py-2 bg-white text-red-600 rounded-xl text-sm font-bold shadow-sm hover:bg-red-50 flex items-center gap-2 border border-red-100">
                    <RefreshCw size={14} /> Retry
                </button>
            </div>
        </div>
    );

    return (
        <div className="bg-white rounded-[2rem] shadow-sm border border-green-50 mb-6 overflow-hidden">
            {/* Main Weather Hero */}
            <div className={`bg-gradient-to-br ${bgGrad} p-5 text-white relative overflow-hidden`}>
                {/* Decorative blobs */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-black/10 rounded-full blur-2xl" />

                <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1.5">
                            <MapPin size={13} className="opacity-80" />
                            <p className="text-xs font-semibold opacity-90 truncate max-w-[160px]">{locationName}</p>
                        </div>
                        <button onClick={getLocation} className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-all" title="Refresh">
                            <RefreshCw size={13} />
                        </button>
                    </div>

                    {/* Temp + icon */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-6xl font-black tracking-tighter leading-none">
                                {Math.round(weather.main.temp)}°
                                <span className="text-3xl font-bold opacity-70">C</span>
                            </p>
                            <p className="text-base font-semibold opacity-90 capitalize mt-1">
                                {weather.weather[0].description}
                            </p>
                            <p className="text-xs opacity-70 mt-0.5">
                                Feels like {Math.round(weather.main.feels_like)}°C
                            </p>
                        </div>
                        <div className="bg-white/20 backdrop-blur p-4 rounded-2xl -rotate-6 hover:rotate-0 transition-transform duration-300">
                            {getWeatherIcon(main)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-0 border-b border-gray-100">
                {[
                    { icon: <Droplets size={14} className="text-blue-500" />, label: 'Humidity', value: `${weather.main.humidity}%` },
                    { icon: <Wind size={14} className="text-sky-500" />, label: 'Wind', value: `${Math.round(weather.wind.speed * 3.6)} km/h` },
                    { icon: <Eye size={14} className="text-purple-500" />, label: 'Visibility', value: `${(weather.visibility / 1000).toFixed(1)} km` },
                    { icon: <Gauge size={14} className="text-orange-500" />, label: 'Pressure', value: `${weather.main.pressure}` },
                ].map(stat => (
                    <div key={stat.label} className="flex flex-col items-center py-3 border-r border-gray-100 last:border-r-0">
                        <div className="mb-1">{stat.icon}</div>
                        <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">{stat.label}</p>
                        <p className="text-xs font-bold text-gray-700">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* 5-day forecast */}
            {forecast.length > 0 && (
                <div className="px-4 py-3">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">5-Day Forecast</p>
                    <div className="flex justify-between">
                        {forecast.map(day => (
                            <div key={day.day} className="flex flex-col items-center gap-1">
                                <p className="text-[10px] font-bold text-gray-500">{day.day}</p>
                                {getWeatherIcon(day.icon, 20)}
                                <p className="text-xs font-bold text-gray-700">{day.temp}°</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Live indicator */}
            <div className="px-4 pb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <p className="text-[9px] text-gray-400 font-medium">Live • OpenWeatherMap API • Updates on reload</p>
            </div>
        </div>
    );
};

export default Weather;
