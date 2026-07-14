import { useState, useRef } from 'react';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';

const LANG_BCP47 = {
    english: 'en-IN',
    telugu: 'te-IN',
    tamil: 'ta-IN',
    kannada: 'kn-IN',
    malayalam: 'ml-IN',
    hindi: 'hi-IN',
    marathi: 'mr-IN',
    gujarati: 'gu-IN',
    punjabi: 'pa-IN',
    odia: 'or-IN',
    bengali: 'bn-IN',
};

export const useTTS = () => {
    const { lang } = useLanguage();
    const [speakingId, setSpeakingId] = useState(null);
    const [loadingId, setLoadingId] = useState(null);
    const currentAudio = useRef(null);

    const stop = () => {
        window.speechSynthesis?.cancel();
        if (currentAudio.current) {
            currentAudio.current.pause();
            currentAudio.current = null;
        }
        setSpeakingId(null);
        setLoadingId(null);
    };

    const speak = async (id, text, options = {}) => {
        if (speakingId === id) {
            stop();
            return;
        }

        stop();
        setLoadingId(id);

        try {
            let textToSpeak = text;
            const targetLang = lang.charAt(0).toUpperCase() + lang.slice(1);
            const bcp47 = LANG_BCP47[lang] || 'en-IN';

            // 1. Translate if not English
            if (lang !== 'english' && !options.skipTranslation) {
                try {
                    const transRes = await axios.post('/api/translate', {
                        text,
                        targetLanguage: targetLang
                    });
                    textToSpeak = transRes.data.translatedText || text;
                } catch (err) {
                    console.warn('TTS Translation failed:', err);
                }
            }

            // 2. Try Backend TTS
            try {
                const ttsRes = await axios.post('/api/text-to-speech', {
                    text: textToSpeak,
                    targetLanguageCode: bcp47
                });

                if (ttsRes.data.audio) {
                    const audio = new Audio(`data:audio/wav;base64,${ttsRes.data.audio}`);
                    currentAudio.current = audio;
                    audio.onplay = () => { setSpeakingId(id); setLoadingId(null); };
                    audio.onended = () => { setSpeakingId(null); currentAudio.current = null; };
                    audio.onerror = () => fallback(id, textToSpeak, bcp47);
                    await audio.play();
                    return;
                }
            } catch (err) {
                console.warn('Backend TTS failed, trying fallback:', err);
            }

            // 3. Browser Fallback
            fallback(id, textToSpeak, bcp47);

        } catch (err) {
            console.error('useTTS error:', err);
            setLoadingId(null);
            setSpeakingId(null);
        }
    };

    const fallback = (id, text, bcp47) => {
        setLoadingId(null);
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = bcp47;
        utter.rate = 0.9;
        utter.onstart = () => setSpeakingId(id);
        utter.onend = () => setSpeakingId(null);
        utter.onerror = () => setSpeakingId(null);

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
    };

    return { speak, stop, speakingId, loadingId };
};
