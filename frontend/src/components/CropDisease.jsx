import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Camera, Image as ImageIcon, UploadCloud, AlertCircle } from 'lucide-react';

const CropDisease = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
            setError(null);
        }
    };

    const handlePredict = async () => {
        if (!selectedImage) return;

        setLoading(true);
        setError(null);
        setResult(null);

        const formData = new FormData();
        formData.append('image', selectedImage);

        try {
            const response = await axios.post('/api/predict', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                timeout: 60000, // 60 seconds for AI analysis
            });
            // Show result even if it contains an error from Gemini - it has disease/treatment fields
            if (response.data && response.data.disease) {
                setResult(response.data);
            } else {
                setError('Unexpected response from analysis service.');
            }
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.treatment || err.response?.data?.error || 'Failed to analyze the image. Please try again.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col space-y-4">
            {/* Upload/Camera Section */}
            <div className="flex justify-center space-x-4">
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 bg-green-50 hover:bg-green-100 border-2 border-green-200 p-4 rounded-xl flex flex-col items-center justify-center transition-colors text-rural-green"
                    aria-label="Take Photo or Upload Image"
                >
                    <Camera size={32} className="mb-2" />
                    <span className="font-semibold">Take Photo</span>
                </button>
            </div>

            <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImageChange}
                ref={fileInputRef}
                className="hidden"
            />

            {/* Image Preview */}
            {previewUrl && (
                <div className="relative rounded-xl overflow-hidden border-2 border-green-200">
                    <img src={previewUrl} alt="Crop Preview" className="w-full h-48 object-cover" />
                    <button
                        onClick={() => { setSelectedImage(null); setPreviewUrl(null); setResult(null); }}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                    >
                        ×
                    </button>
                </div>
            )}

            {/* Action Button */}
            {previewUrl && !result && (
                <button
                    onClick={handlePredict}
                    disabled={loading}
                    className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-md transition-colors flex justify-center items-center
            ${loading ? 'bg-green-400 cursor-not-allowed' : 'bg-rural-green hover:bg-green-800'}`}
                >
                    {loading ? (
                        <div className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Analyzing...
                        </div>
                    ) : (
                        <>
                            <UploadCloud className="mr-2" /> Analyze Crop
                        </>
                    )}
                </button>
            )}

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-start">
                    <AlertCircle className="mr-2 flex-shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {/* Result Display */}
            {result && (
                <div className="bg-green-50 p-5 rounded-xl border border-green-200 shadow-inner mt-4">
                    <h3 className="text-xl font-bold text-rural-green mb-2 border-b border-green-200 pb-2">Analysis Result</h3>

                    <div className="mb-3">
                        <span className="text-sm text-gray-500 uppercase font-bold">Detected Condition</span>
                        <p className="text-lg font-bold text-gray-800">{result.disease}</p>
                    </div>

                    <div className="mb-3">
                        <span className="text-sm text-gray-500 uppercase font-bold">Confidence</span>
                        <div className="flex items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                                <div className="bg-rural-green h-2.5 rounded-full" style={{ width: result.confidence || '0%' }}></div>
                            </div>
                            <span className="text-sm font-semibold">{result.confidence}</span>
                        </div>
                    </div>

                    <div>
                        <span className="text-sm text-gray-500 uppercase font-bold">Suggested Treatment</span>
                        <p className="text-gray-700 mt-1">{result.treatment}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CropDisease;
