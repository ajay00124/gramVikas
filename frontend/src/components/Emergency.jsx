import React, { useState } from 'react';
import axios from 'axios';
import { MapPin, Navigation, AlertTriangle, PhoneCall } from 'lucide-react';

const Emergency = () => {
    const [hospitals, setHospitals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [locationStatus, setLocationStatus] = useState(null);

    const findHospitals = () => {
        setLoading(true);
        setError(null);
        setHospitals([]);
        setLocationStatus("Acquiring GPS location...");

        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser.');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                setLocationStatus("Searching for nearby hospitals...");

                try {
                    const response = await axios.get(`/api/emergency?lat=${latitude}&lng=${longitude}`);
                    setHospitals(response.data.hospitals || []);
                    if (response.data.hospitals && response.data.hospitals.length === 0) {
                        setLocationStatus("No hospitals found nearby.");
                    } else {
                        setLocationStatus(null);
                    }
                } catch (err) {
                    console.error(err);
                    setError('Failed to find hospitals. Please check your internet connection.');
                    setLocationStatus(null);
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                console.error(err);
                // Provide fallback coordinates for hackathon demo if user denies GPS
                console.log("GPS Denied or Error, using fallback location for demo purposes");
                handleFallbackLocation();
            },
            { timeout: 10000, maximumAge: 0, enableHighAccuracy: true }
        );
    };

    const handleFallbackLocation = async () => {
        setLocationStatus("Using fallback location (GPS denied). Searching...");
        // Fallback coordinates (e.g., somewhere in central India)
        const lat = 21.1458;
        const lng = 79.0882;

        try {
            const response = await axios.get(`/api/emergency?lat=${lat}&lng=${lng}`);
            setHospitals(response.data.hospitals || []);
            setLocationStatus(null);
        } catch (err) {
            setError('Failed to find hospitals. Please check your internet connection.');
            setLocationStatus(null);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col space-y-6">

            {/* Big Emergency Button */}
            <div className="flex flex-col items-center">
                <button
                    onClick={findHospitals}
                    disabled={loading}
                    className={`relative w-40 h-40 rounded-full shadow-2xl flex flex-col items-center justify-center text-white
             transition-transform transform active:scale-95
             ${loading ? 'bg-red-400 cursor-not-allowed' : 'bg-gradient-to-br from-red-500 to-red-700 hover:from-red-600 hover:to-red-800'}`}
                >
                    {/* Ripple effect for visual feedback */}
                    <div className="absolute inset-0 rounded-full border-4 border-white opacity-20 animate-ping"></div>

                    <PhoneCall size={48} className={`mb-2 ${loading ? 'animate-pulse' : ''}`} />
                    <span className="font-bold text-xl uppercase tracking-wider">{loading ? 'SOS...' : 'SOS'}</span>
                </button>
                <p className="mt-4 text-gray-600 font-medium text-center px-4">
                    Tap to instantly find the 3 nearest hospitals for medical emergencies.
                </p>
            </div>

            {/* Status Indicators */}
            {locationStatus && (
                <div className="bg-orange-50 text-orange-700 p-3 rounded-lg text-sm flex items-center justify-center font-medium animate-pulse">
                    <MapPin size={16} className="mr-2" /> {locationStatus}
                </div>
            )}

            {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-xl flex items-start border border-red-200">
                    <AlertTriangle className="mr-3 flex-shrink-0 mt-0.5" />
                    <p className="font-semibold">{error}</p>
                </div>
            )}

            {/* Hospital List Results */}
            {hospitals.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-800 border-b pb-2">Nearby Hospitals</h3>

                    {hospitals.map((hospital, index) => (
                        <div key={index} className="bg-white p-4 rounded-xl shadow border border-gray-100 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-lg text-gray-800 leading-tight pr-4">{hospital.name}</h4>
                                <div className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                                    {hospital.distance}
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 mb-3 line-clamp-2">{hospital.address}</p>

                            <a
                                href={hospital.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white border border-blue-200 py-3 rounded-lg flex items-center justify-center font-bold transition-colors"
                            >
                                <Navigation size={18} className="mr-2" /> Open In Maps
                            </a>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Emergency;
