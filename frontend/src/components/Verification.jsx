import React, { useState, useRef, useEffect } from 'react';

const Verification = ({ onBackToRegister, onVerificationSuccess, email = "user@example.com" }) => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(54);
    const inputRefs = useRef([]);

    // Mask email for display (e.g., "*****@gmail.com")
    const maskedEmail = email.includes('@')
        ? `${'*'.repeat(5)}${email.substring(email.indexOf('@'))}`
        : '********@gmail.com';

    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `0${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleResend = () => {
        setTimer(54);
        // Add actual resend logic here
    };

    const handleChange = (index, value) => {
        // Only allow numbers
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move to next input automatically
        if (value !== '' && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Move to previous input on backspace if current is empty
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleVerify = () => {
        const otpString = otp.join('');
        if (otpString.length === 6) {
            onVerificationSuccess();
        } else {
            alert('Please enter a valid 6-digit verification code.');
        }
    };

    return (
        <div className="bg-white font-sans text-slate-900 min-h-screen flex justify-center">
            <div className="relative flex h-full min-h-screen w-full flex-col max-w-[430px] mx-auto overflow-x-hidden shadow-2xl">

                {/* Header */}
                <div className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
                    <button
                        onClick={onBackToRegister}
                        className="text-slate-900 flex items-center justify-center h-10 w-10 shrink-0 cursor-pointer hover:bg-slate-100 rounded-full transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <h2 className="text-slate-900 text-lg font-semibold leading-tight tracking-tight flex-1 text-center pr-10">Verification</h2>
                </div>

                {/* Progress Indicators */}
                <div className="flex w-full flex-row items-center justify-center gap-2 py-4">
                    <div className="h-1.5 w-8 rounded-full bg-green-500"></div>
                    <div className="h-1.5 w-8 rounded-full bg-green-500"></div>
                    <div className="h-1.5 w-8 rounded-full bg-green-500"></div>
                </div>

                {/* Title and Icon */}
                <div className="px-6 pt-10 pb-6 text-center">
                    <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h1 className="text-slate-900 tracking-tight text-3xl font-bold leading-tight">Verify your mail</h1>
                    <p className="text-slate-500 text-[15px] font-normal leading-relaxed mt-4 px-4">
                        Enter the 6-digit code we sent to <br />
                        <span className="font-semibold text-slate-900">{maskedEmail}</span>
                    </p>
                </div>

                <div className="flex flex-col gap-10 px-6 py-6">
                    {/* OTP Input Fields */}
                    <div className="flex justify-between gap-2.5 max-w-sm mx-auto w-full">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                className="w-full aspect-[4/5] text-center text-2xl font-bold border border-slate-200 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none shadow-sm"
                                maxLength={1}
                                type="tel"
                                placeholder={digit === '' ? '•' : ''}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                            />
                        ))}
                    </div>

                    {/* Resend Timer */}
                    <div className="flex flex-col items-center gap-3">
                        <p className="text-slate-500 text-sm font-medium">
                            Didn't receive the code?
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleResend}
                                disabled={timer > 0}
                                className="text-green-500 font-bold text-[15px] hover:opacity-80 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors"
                            >
                                Resend Code
                            </button>
                            {timer > 0 && (
                                <span className="text-slate-400 text-[15px] font-medium">
                                    in {formatTime(timer)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Verify Button */}
                    <div className="pt-4">
                        <button
                            onClick={handleVerify}
                            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl text-[17px] shadow-lg shadow-green-500/20 transition-all active:scale-[0.98] h-14"
                        >
                            Verify
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-auto pb-10 text-center">
                    <p className="text-slate-400 text-[13px] px-12 leading-relaxed">
                        Secure verification powered by industry-standard encryption.
                    </p>
                </div>

                <div className="h-8 w-full"></div>
            </div>
        </div>
    );
};

export default Verification;
