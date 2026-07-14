import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Mic, Square, Volume2, VolumeX, User, Bot, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Map language code → BCP-47 for TTS
const LANG_TO_BCP47 = {
    english: 'en-IN',
    telugu: 'te-IN',
    tamil: 'ta-IN',
    kannada: 'kn-IN',
    malayalam: 'ml-IN',
    tulu: 'kn-IN', // Tulu uses Kannada script/voice as fallback
    hindi: 'hi-IN',
    marathi: 'mr-IN',
    gujarati: 'gu-IN',
    punjabi: 'pa-IN',
    odia: 'or-IN',
    bengali: 'bn-IN',
    assamese: 'as-IN',
};

const VoiceAssistant = () => {
    const { lang, t } = useLanguage();
    const [isListening, setIsListening] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Namaste! Please ask any question about government schemes.' }
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [speakingIndex, setSpeakingIndex] = useState(null); // which message is speaking
    const [ttsLoadingIndex, setTtsLoadingIndex] = useState(null); // loading state per message

    const mediaRecorder = useRef(null);
    const audioChunks = useRef([]);
    const currentAudio = useRef(null);

    const stopCurrentAudio = () => {
        if (currentAudio.current) {
            currentAudio.current.pause();
            currentAudio.current.currentTime = 0;
            currentAudio.current = null;
        }
        setSpeakingIndex(null);
        setTtsLoadingIndex(null);
    };

    const startRecording = async () => {
        setError(null);
        stopCurrentAudio();

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder.current = new MediaRecorder(stream);
            audioChunks.current = [];

            mediaRecorder.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunks.current.push(event.data);
                }
            };

            mediaRecorder.current.onstop = async () => {
                const audioBlob = new Blob(audioChunks.current, { type: 'audio/wav' });
                await processAudioInput(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.current.start();
            setIsListening(true);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            setError('Could not access microphone. Please check permissions.');
            setIsListening(false);
        }
    };

    const stopRecording = () => {
        if (mediaRecorder.current && mediaRecorder.current.state === 'recording') {
            mediaRecorder.current.stop();
            setIsListening(false);
        }
    };

    const processAudioInput = async (audioBlob) => {
        setLoading(true);

        const formData = new FormData();
        formData.append('audio', audioBlob, 'speech.wav');

        try {
            const sttResponse = await axios.post('/api/speech-to-text', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const transcript = sttResponse.data.transcript;

            if (!transcript || transcript.trim() === '') {
                throw new Error('Could not understand the audio.');
            }

            await handleUserQuery(transcript);
        } catch (err) {
            console.error('STT Error:', err);
            setError(err.message || 'Failed to process speech input.');
            setLoading(false);
        }
    };

    const handleUserQuery = async (query) => {
        const newMessages = [...messages, { sender: 'user', text: query }];
        setMessages(newMessages);
        setLoading(true);
        setError(null);

        try {
            const askResponse = await axios.post('/api/ask', { query, language: lang });
            const reply = askResponse.data.reply;

            setMessages(prev => [...prev, { sender: 'bot', text: reply }]);

            // Auto-play TTS for the bot response in selected language
            const botIndex = newMessages.length; // index of the new bot message
            await speakMessage(reply, botIndex);

        } catch (err) {
            console.error('Ask API Error:', err);
            setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I could not fetch information at this time.' }]);
            setError('Failed to reach the assistant service.');
        } finally {
            setLoading(false);
        }
    };

    // Speak a specific message (by index) using the selected app language
    const speakMessage = async (text, messageIndex) => {
        stopCurrentAudio();
        setTtsLoadingIndex(messageIndex);

        const langCode = LANG_TO_BCP47[lang] || 'en-IN';

        try {
            // Try backend TTS first (SARVAM API)
            const ttsResponse = await axios.post('/api/text-to-speech', {
                text: text,
                targetLanguageCode: langCode
            });

            const audioBase64 = ttsResponse.data.audio;
            if (audioBase64) {
                const audioUrl = `data:audio/wav;base64,${audioBase64}`;
                const audio = new Audio(audioUrl);
                currentAudio.current = audio;

                audio.onplay = () => { setSpeakingIndex(messageIndex); setTtsLoadingIndex(null); };
                audio.onended = () => { setSpeakingIndex(null); currentAudio.current = null; };
                audio.onerror = () => { setSpeakingIndex(null); setTtsLoadingIndex(null); currentAudio.current = null; };

                await audio.play();
                return;
            }
        } catch (err) {
            console.warn('Backend TTS failed, using browser Speech Synthesis:', err);
        }

        // Fallback: use browser Web Speech API
        setTtsLoadingIndex(null);
        try {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = langCode;
            utterance.rate = 0.92;
            utterance.pitch = 1;
            utterance.volume = 1;

            utterance.onstart = () => setSpeakingIndex(messageIndex);
            utterance.onend = () => setSpeakingIndex(null);
            utterance.onerror = () => setSpeakingIndex(null);

            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        } catch (err) {
            console.error('Browser TTS also failed:', err);
            setError('Could not play audio.');
            setSpeakingIndex(null);
        }
    };

    const stopSpeaking = () => {
        window.speechSynthesis?.cancel();
        stopCurrentAudio();
    };

    // Get display name of current language
    const langLabel = lang.charAt(0).toUpperCase() + lang.slice(1);

    return (
        <div className="flex flex-col h-[62vh]">

            {/* Current language indicator for TTS */}
            <div className="flex items-center justify-between mb-3 px-1">
                <p className="text-xs text-gray-500 font-medium">
                    🎙️ Responses will be spoken in <span className="text-green-700 font-bold">{langLabel}</span>
                </p>
                {speakingIndex !== null && (
                    <button
                        onClick={stopSpeaking}
                        className="text-xs text-red-500 font-semibold flex items-center gap-1 bg-red-50 px-2 py-1 rounded-lg"
                    >
                        <VolumeX size={12} /> Stop
                    </button>
                )}
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-3 rounded-2xl shadow-sm
                            ${msg.sender === 'user'
                                ? 'bg-green-600 text-white rounded-tr-none'
                                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'}`}
                        >
                            <div className="flex items-start gap-2">
                                <div className="mt-1 opacity-70 flex-shrink-0">
                                    {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                                </div>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap flex-1">{msg.text}</p>

                                {/* Speaker button — only on bot messages */}
                                {msg.sender === 'bot' && (
                                    <button
                                        onClick={() =>
                                            speakingIndex === index
                                                ? stopSpeaking()
                                                : speakMessage(msg.text, index)
                                        }
                                        disabled={ttsLoadingIndex === index}
                                        title={`Read aloud in ${langLabel}`}
                                        className={`flex-shrink-0 ml-1 mt-0.5 p-1.5 rounded-full transition-all
                                            ${speakingIndex === index
                                                ? 'bg-green-100 text-green-600 animate-pulse'
                                                : ttsLoadingIndex === index
                                                    ? 'bg-gray-100 text-gray-400 cursor-wait'
                                                    : 'bg-gray-100 text-gray-500 hover:bg-green-100 hover:text-green-600'}`}
                                    >
                                        {ttsLoadingIndex === index
                                            ? <Loader2 size={14} className="animate-spin" />
                                            : speakingIndex === index
                                                ? <VolumeX size={14} />
                                                : <Volume2 size={14} />
                                        }
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 flex space-x-2">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 text-red-600 text-sm p-2 rounded-lg mb-3 flex items-center">
                    <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                    {error}
                </div>
            )}

            {/* Mic Controls */}
            <div className="flex flex-col items-center space-y-3">
                <button
                    onClick={isListening ? stopRecording : startRecording}
                    disabled={loading}
                    className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300
                        ${isListening
                            ? 'bg-red-500 animate-pulse scale-110'
                            : loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 hover:scale-105'}`}
                    aria-label={isListening ? 'Stop listening' : 'Start listening'}
                >
                    {isListening ? <Square size={28} /> : <Mic size={36} />}
                </button>
                <p className="text-gray-500 font-semibold text-base text-center h-6">
                    {isListening ? t('listening') : loading ? t('thinking') : t('tapMic')}
                </p>
            </div>

            {/* Fallback Text Input */}
            <div className="mt-3 border-t pt-3">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const input = e.target.elements.q;
                        if (input.value.trim()) {
                            handleUserQuery(input.value);
                            input.value = '';
                        }
                    }}
                    className="flex shadow-sm"
                >
                    <input
                        type="text"
                        name="q"
                        placeholder={t('typeQuestion')}
                        className="flex-1 border border-gray-200 rounded-l-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-700 transition-colors text-white px-5 py-3 rounded-r-xl text-sm font-bold"
                    >
                        {t('ask')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VoiceAssistant;
