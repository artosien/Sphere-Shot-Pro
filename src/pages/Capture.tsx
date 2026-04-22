import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { useNavigate } from 'react-router-dom';

const TOTAL_NEEDED = 12;
const CAPTURE_GRID_ARRAY = Array.from({ length: TOTAL_NEEDED });

export default function Capture() {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const [capturedCount, setCapturedCount] = useState(0);
  const [alignment, setAlignment] = useState(true); // Mock alignment

  const handleCapture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    // In a real app, we would save this image
    if (capturedCount < TOTAL_NEEDED) {
        setCapturedCount(prev => prev + 1);
    } else {
        navigate('/stitching');
    }
  }, [webcamRef, capturedCount, navigate]);

  const progress = (capturedCount / TOTAL_NEEDED) * 100;
  const strokeDashoffset = 226 - (226 * progress) / 100;

  return (
    <div className="relative h-screen w-full flex flex-col bg-black overflow-hidden">
      {/* Camera Layer */}
      <div className="absolute inset-0 z-0">
         <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="h-full w-full object-cover"
            videoConstraints={{ facingMode: "environment" }}
            onUserMediaError={() => console.log("Camera not available")}
         />
         {/* Fallback Background if camera fails or loads */}
         <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
      </div>

      {/* UI Overlay */}

      {/* Top Left Status */}
      <div className="absolute top-14 left-6 z-30">
        <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex flex-col gap-2">
            <div className="relative w-24 h-16 border border-white/20 rounded-md bg-white/5 overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-1 p-1">
                    {CAPTURE_GRID_ARRAY.map((_, i) => (
                        <div key={i} className="flex items-center justify-center">
                            <div className={`size-1.5 rounded-full ${i < capturedCount ? 'bg-primary' : 'bg-white/10'}`}></div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex justify-between items-center px-0.5">
                <span className="text-[8px] font-bold uppercase tracking-wider text-white/60">Sphere Map</span>
                <span className="text-[8px] font-bold text-primary">{capturedCount}/{TOTAL_NEEDED}</span>
            </div>
        </div>
      </div>

      {/* Top Center Controls */}
      <div className="z-20 pt-12 px-6 flex flex-col items-center w-full">
        <div className="flex items-center justify-between w-full mb-6">
            <button onClick={() => navigate('/home')} className="p-2 rounded-full bg-black/20 backdrop-blur-md text-white">
                <span className="material-symbols-outlined">close</span>
            </button>
            <div className="flex flex-col items-center">
                <h2 className="text-white text-sm font-bold tracking-widest uppercase shadow-black drop-shadow-md">360° Panorama</h2>
            </div>
            <button className="p-2 rounded-full bg-black/20 backdrop-blur-md text-white">
                <span className="material-symbols-outlined">settings</span>
            </button>
        </div>

        {/* Alignment Indicator */}
        <div className="flex flex-col items-center gap-2">
            <div className="relative flex items-center justify-center size-20">
                <svg className="absolute size-20 -rotate-90">
                    <circle cx="40" cy="40" fill="transparent" r="36" stroke="rgba(255,255,255,0.2)" strokeWidth="4"></circle>
                    <circle cx="40" cy="40" fill="transparent" r="36" stroke="#0d7ff2" strokeDasharray="226" strokeDashoffset={strokeDashoffset} strokeLinecap="round" strokeWidth="4"></circle>
                </svg>
                <span className="text-white text-lg font-bold">{Math.round(progress)}%</span>
            </div>
            <p className="text-xs font-medium text-white/80 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm mt-2">
                Rotate slowly to the right
            </p>
        </div>
      </div>

      {/* Center Alignment Lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <div className="absolute w-full px-12">
            <div className={`h-0.5 rounded-full transition-colors ${alignment ? 'bg-primary shadow-[0_0_10px_rgba(13,127,242,0.5)]' : 'bg-white/50'}`}></div>
        </div>
        <div className="flex flex-col items-center gap-6">
            <div className="size-48 rounded-xl border-2 border-dashed border-primary/60 flex items-center justify-center bg-primary/5 backdrop-blur-[2px]">
                <div className="size-2 bg-primary rounded-full shadow-[0_0_15px_#0d7ff2]"></div>
            </div>
            <p className="text-white text-sm font-medium drop-shadow-lg">Align target point</p>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="z-20 mt-auto pb-12 px-6 w-full">
        <div className="flex items-center justify-between gap-4">
            <div className="w-14 h-14 rounded-lg border-2 border-white/50 overflow-hidden bg-black shadow-lg">
                <img alt="Thumbnail" className="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvGE_MIRBg4HZKwJyV_gHW4M1nmWnBXSYhSb2o_0myrgmtg8rE4vfAoIpVRoX0JuwKYK0pi4jM9fDx83yAq7J9RLsxn2heMD3j1ACJsLUXBsreMWtZyXKAhtZpnhRWaMvev21K9MfglLiF7TVTcAFoPXuwW7SzB8A6NYoKdOtYwsSDiyX4BR7sOo3Jggesf9C0ZRiHrMCPomNM5Feb5JCkppCZeZLsqJI3nYAJF7CFLbi81uE_TdNUlkOzQXM-XbpiGRm1wVcoWEjY" />
            </div>

            <div className="flex items-center gap-8 px-8 py-4 bg-black/40 backdrop-blur-xl rounded-full border border-white/10">
                <button onClick={() => setCapturedCount(0)} className="flex items-center justify-center text-white/80">
                    <span className="material-symbols-outlined text-2xl">close</span>
                </button>

                <button
                    onClick={capturedCount >= TOTAL_NEEDED ? () => navigate('/stitching') : handleCapture}
                    className="relative size-16 rounded-full bg-white flex items-center justify-center shadow-2xl transition-transform active:scale-90"
                >
                    <div className="size-14 rounded-full border-2 border-black/10 flex items-center justify-center">
                        <div className={`size-12 rounded-full ${capturedCount >= TOTAL_NEEDED ? 'bg-green-500' : 'bg-primary'}`}>
                             {capturedCount >= TOTAL_NEEDED && <span className="material-symbols-outlined text-white">check</span>}
                        </div>
                    </div>
                </button>

                <button className="flex items-center justify-center text-white/80">
                    <span className="material-symbols-outlined text-2xl">flash_on</span>
                </button>
            </div>

            <button className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10 text-white">
                <span className="material-symbols-outlined">grid_view</span>
            </button>
        </div>
      </div>
    </div>
  );
}
