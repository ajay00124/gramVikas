import React from 'react';

const Success = ({ onGetStarted }) => {
    return (
        <div className="bg-[#f0f4f0] font-sans text-slate-900 min-h-screen flex items-center justify-center">
            <div className="relative flex h-full min-h-[812px] w-full max-w-[375px] flex-col bg-[#f4f9f4] overflow-hidden shadow-2xl border border-white/50 sm:rounded-[3rem]">

                {/* Header */}
                <div className="flex items-center p-6 pb-2 justify-between">
                    <button
                        onClick={onGetStarted}
                        className="text-slate-900 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200/40 hover:bg-slate-300/50 transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Success</h2>
                </div>

                {/* Main Content */}
                <div className="flex flex-col px-6 flex-1 justify-center items-center">
                    <div className="relative flex flex-col items-center gap-10 w-full">

                        {/* Checkmark Icon with Glow */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-[#39d353]/20 blur-3xl rounded-full scale-150"></div>
                            <div className="relative flex items-center justify-center h-32 w-32 bg-[#39d353] rounded-full shadow-lg shadow-[#39d353]/20">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col items-center gap-4 text-center mt-4">
                            <h1 className="text-slate-900 text-3xl font-bold leading-tight tracking-tight">
                                Registration<br />Successful!
                            </h1>
                            <p className="text-slate-500 text-base font-medium leading-relaxed max-w-[280px]">
                                Hey Harvester of India <br />
                                you are the "BACK BONE OF INDIA"<br />
                                "Anna Datha Sukhibhava"<br /><br />
                            </p>
                        </div>

                        {/* Pagination Dots */}
                        <div className="flex gap-2">
                            <div className="h-2 w-2 rounded-full bg-[#39d353]/20"></div>
                            <div className="h-2 w-2 rounded-full bg-[#39d353]/20"></div>
                            <div className="h-2 w-8 rounded-full bg-[#39d353]"></div>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col px-8 py-10 gap-4 mt-auto">
                    <button
                        onClick={onGetStarted}
                        className="flex w-full cursor-pointer items-center justify-center rounded-2xl h-16 bg-[#39d353] hover:bg-[#32b848] text-white text-lg font-bold leading-normal tracking-wide transition-all active:scale-[0.98] shadow-lg shadow-[#39d353]/20"
                    >
                        <span>Get Started</span>
                    </button>
                    <button
                        onClick={onGetStarted}
                        className="flex w-full cursor-pointer items-center justify-center rounded-2xl h-16 bg-white hover:bg-slate-50 border border-slate-100 text-slate-600 text-base font-semibold leading-normal tracking-wide transition-all active:scale-[0.98]"
                    >
                        <span>View Profile</span>
                    </button>
                </div>

                {/* Bottom Bar */}
                <div className="flex justify-center pb-3">
                    <div className="w-32 h-1.5 bg-slate-300/50 rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

export default Success;
