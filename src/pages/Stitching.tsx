import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Stitching() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => navigate('/viewer/new-project'), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total

    return () => clearInterval(interval);
  }, [navigate]);

  const strokeDashoffset = 628 - (628 * progress) / 100;

  return (
    <div className="relative min-h-screen bg-background-light dark:bg-background-dark font-display text-white overflow-hidden flex flex-col">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <img
          alt="Last captured frame blurred"
          className="w-full h-full object-cover blur-xl scale-110 opacity-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMQjN-hcqWoAetKbZzxLYjfAPtj7VKVViD5caAlHo66JHzD30PfdsdmSaKjZCCXMCPEB16PbgXM_1uAi9V8AdaF7Fv7nEROga0h6ZlnzPnlxTahmiKLI9uWTndWZhbQeooxJ3QhmBlrvfu193jEgq07O30GBrQIP59wugNdkrzCtF8lMwyrkNGAR_xEf9V0EhI-3oGq1lE7qXl71YfS7GvtbotPPriCtFnUCOn8qGvwNtMaa8l_Ecn-xyPHr7y8-Klbw_mSoGX6s4c"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Main Content UI */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Top App Bar */}
        <div className="flex items-center p-4 justify-between">
          <div className="size-12 flex items-center justify-start"></div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Sphere Shot Pro</h2>
          <div className="size-12"></div>
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <h1 className="text-white text-3xl font-bold text-center mb-12 tracking-tight">
            Stitching your masterpiece...
          </h1>

          {/* Circular Progress Loader */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-64 h-64 rounded-full border-2 border-primary/20"></div>
            <svg className="w-56 h-56 transform -rotate-90">
              <circle className="text-white/10" cx="112" cy="112" fill="transparent" r="100" stroke="currentColor" strokeWidth="8"></circle>
              <circle
                className="text-primary drop-shadow-[0_0_8px_rgba(13,127,242,0.6)] transition-all duration-300 ease-out"
                cx="112" cy="112" fill="transparent" r="100" stroke="currentColor"
                strokeDasharray="628"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                strokeWidth="8"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-white tracking-tighter">{Math.round(progress)}%</span>
              <span className="text-xs uppercase tracking-widest text-primary font-bold mt-1">Processing</span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-primary/80 text-sm font-medium uppercase tracking-widest">Merging 12 High-Res Frames</p>
          </div>
        </div>

        {/* Bottom UI Section */}
        <div className="px-6 pb-10 space-y-6">
          <div className="glass-panel p-5 rounded-xl flex items-center gap-4 border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="bg-primary/20 p-2 rounded-lg">
              <span className="material-symbols-outlined text-primary">lightbulb</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-white text-sm font-bold">Pro Tip</p>
              <p className="text-white/60 text-sm leading-relaxed">Hold your phone steady for better results next time.</p>
            </div>
            <div className="ml-auto">
              <span className="material-symbols-outlined text-white/40 text-sm">arrow_forward_ios</span>
            </div>
          </div>

          <div className="flex px-4 pt-4">
            <button
              onClick={() => navigate('/home')}
              className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-white/5 border border-white/10 text-white/60 text-base font-bold transition-colors active:bg-white/10 active:text-white"
            >
              Cancel Stitching
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
