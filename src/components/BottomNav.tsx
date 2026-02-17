import { useNavigate } from 'react-router-dom';

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-4 py-3 pb-8 flex items-end justify-between z-50">
      <div
        className="flex-1 flex flex-col items-center gap-1 text-primary cursor-pointer"
        onClick={() => navigate('/home')}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
        <span className="text-[10px] font-medium">Home</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400 cursor-pointer">
        <span className="material-symbols-outlined">auto_awesome_motion</span>
        <span className="text-[10px] font-medium">Projects</span>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center -mt-8 relative z-50">
        <button
          onClick={() => navigate('/capture')}
          className="bg-primary size-16 rounded-full flex items-center justify-center shadow-lg shadow-primary/40 border-4 border-background-light dark:border-[#101922] transition-transform active:scale-90 cursor-pointer"
        >
          <span className="material-symbols-outlined text-white text-3xl font-medium">photo_camera</span>
        </button>
        <span className="text-[10px] font-bold text-primary mt-1">Camera</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400 cursor-pointer">
        <span className="material-symbols-outlined">cloud_sync</span>
        <span className="text-[10px] font-medium">Cloud</span>
      </div>
      <div className="flex-1 flex flex-col items-center gap-1 text-slate-500 dark:text-slate-400 cursor-pointer">
        <span className="material-symbols-outlined">settings</span>
        <span className="text-[10px] font-medium">Settings</span>
      </div>
    </nav>
  );
}
