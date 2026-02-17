import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function Viewer() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [zoom, setZoom] = useState(1.2);

  // Mock image based on ID or default
  const image = id === '2'
    ? "https://lh3.googleusercontent.com/aida-public/AB6AXuC0XOdUhx9XVzR3Lei9O_wJg3MJyMRGovPYm55S4u9U6U0te05LDeMNdm3NJmB1w1E8TqE0ZOr643EV_yQ-e_AjWE9oraNr9Sr_NNj2pcKTTLDG03cC0o4VF0gR2O6hyNevzmx1Q1-tsqZZiykrkFihj9BhDCw9qPBgM4n6aiXS9WZ4X7iZtvSzl_S7FFIddM7xid8aUub_PnDHZeoxGRhlsXqiNrDb49AP1Waw2RnDlTTJ86RVNQ9tvsjWJA7z8sBfU_gddsc6npCs"
    : "https://lh3.googleusercontent.com/aida-public/AB6AXuBSXf1H398tIBWw5ASjR1yO2YhdzoL3fr7oqgKLAeyYyvFVC6a8XwXAZce_MIIWYZkMqFA_hHs3Xp31gMkyhG5BTrJLcPPX-MLOcNEDlD-m_37NvP6NW8sfRscC5RP15-LACExavh5Z1QklPkyy_zaBzoXqJRpf-98a5XNRAr9YVUbAPgQX2h2K8AFWpwp8VjAQBThdceASGWGl7DTN11C6ZE-i_-JsynbO0Exsgye_ZPKQP5Vqd57pLclhrPuGpvD4NPdCBMzVN3Bg";

  return (
    <div className="relative h-screen w-full flex flex-col bg-black overflow-hidden">
        {/* 360 Panorama Canvas */}
        <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
            <div
                className="w-full h-full bg-center bg-cover transition-transform duration-100 ease-out"
                style={{
                    backgroundImage: `url("${image}")`,
                    transform: `scale(${zoom})`
                }}
            >
                <div className="flex flex-col items-center justify-center h-full gap-4 opacity-60">
                    <div className="p-6 rounded-full border-2 border-white/30 flex items-center justify-center animate-pulse">
                        <span className="material-symbols-outlined text-5xl text-white">screen_rotation</span>
                    </div>
                    <p className="text-sm font-medium tracking-widest uppercase text-white drop-shadow-md">Tilt or drag to explore</p>
                </div>
            </div>
        </div>

        {/* UI Overlay */}
        <div className="relative z-10 flex flex-col h-screen justify-between pointer-events-none">
            {/* Top Bar */}
            <div className="pointer-events-auto p-4 pt-8">
                <div className="flex items-center glass-panel p-4 rounded-xl justify-between border border-white/10 bg-black/40 backdrop-blur-md">
                    <button onClick={() => navigate('/home')} className="flex size-10 items-center justify-center cursor-pointer hover:bg-white/10 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-white">arrow_back_ios_new</span>
                    </button>
                    <div className="flex flex-col items-center text-white">
                        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
                            {id === 'new-project' ? 'New Project' : 'Modern Loft 360'}
                        </h2>
                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Sphere Shot Pro</span>
                    </div>
                    <div className="flex size-10 items-center justify-center">
                        <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-white/10 hover:bg-white/20 transition-colors text-white">
                            <span className="material-symbols-outlined">share</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-col gap-4 p-4 pb-8 pointer-events-auto">
                {/* Zoom Slider */}
                <div className="glass-panel rounded-xl border border-white/10 bg-black/40 backdrop-blur-md p-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 min-w-[80px]">
                            <span className="material-symbols-outlined text-white/70 text-sm">zoom_in</span>
                            <p className="text-white text-base font-medium">Zoom</p>
                        </div>
                        <div className="flex-1 flex items-center">
                            <input
                                type="range"
                                min="1"
                                max="3"
                                step="0.1"
                                value={zoom}
                                onChange={(e) => setZoom(parseFloat(e.target.value))}
                                className="w-full accent-primary h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                        <p className="text-white text-sm font-normal min-w-[40px] text-right">{zoom}x</p>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex justify-between items-center gap-4">
                    <div className="flex gap-3">
                        <button className="glass-panel p-4 rounded-xl text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10 bg-black/40 backdrop-blur-md">
                            <span className="material-symbols-outlined">fullscreen</span>
                        </button>
                        <button className="glass-panel p-4 rounded-xl text-white flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10 bg-black/40 backdrop-blur-md">
                            <span className="material-symbols-outlined">info</span>
                        </button>
                    </div>

                    <button className="flex-1 bg-primary text-white flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all">
                        <span className="material-symbols-outlined">view_in_ar</span>
                        <span>Enter VR Mode</span>
                    </button>
                </div>
            </div>

            <div className="fixed bottom-0 w-full h-8 flex justify-center items-end pb-2 z-20 pointer-events-none">
                <div className="w-32 h-1.5 bg-white/30 rounded-full"></div>
            </div>
        </div>
    </div>
  );
}
