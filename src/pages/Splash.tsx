import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex items-center justify-center overflow-hidden bg-gray-100 dark:bg-gray-900">
      <div className="relative w-full h-full max-w-[430px] overflow-hidden vibrant-gradient shadow-2xl md:rounded-[50px] flex flex-col items-center justify-between">

        {/* Status Bar Placeholder */}
        <div className="w-full px-8 pt-14 pb-4 flex justify-between items-center z-10">
          <span className="text-white text-sm font-bold tracking-tight">9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-4 text-white">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <div className="flex gap-0.5 items-end h-3">
               <div className="w-1 h-2 bg-white rounded-sm opacity-60"></div>
               <div className="w-1 h-3 bg-white rounded-sm"></div>
               <div className="w-1 h-4 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center px-10 text-center flex-grow -mt-20">
          <div className="relative w-56 h-56 mb-10 shadow-xl rounded-[40px] overflow-hidden border-4 border-white/10">
            <img
              alt="Sphere Shot Pro Logo"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlRgZghQyAlkS6rm77KzmRWqCS0MorPnjmVacnbyptnhYiKMSKeA-vEIhdpxhlkJuw3CiEIYyWCtOa-kzfOExe7e6KhDx6IyHEbVKy23kK7jI-EoDWUhXNWuYC0TAWH7nIJ9ATPOgSlQ8lKbE1-DS4VpPS4ywBV4NndcMlUGV0jmfP-arvumb_OA91CXiVvng-YOdyY2XDj7wa5wZHIqwqQk0vc4uJlS4YedqRONzp49VWV3-fzIrAMpxQlmHJufWDoT9H5nkM5qsN"
            />
          </div>
          <h1 className="text-white text-4xl font-bold tracking-tight mb-3">
            Sphere Shot Pro
          </h1>
          <p className="text-white/90 text-lg font-medium tracking-wide">
            Immersive 360° Stitching
          </p>
        </div>

        {/* Footer / Loader */}
        <div className="w-full px-12 pb-16 flex flex-col items-center">
          <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mb-4">
            <div className="h-full bg-white rounded-full animate-[width_2s_ease-in-out_infinite]" style={{ width: '65%' }}></div>
          </div>
          <span className="text-white font-semibold text-xs uppercase tracking-[0.25em]">
            Initializing Environment
          </span>
          <div className="mt-12 w-32 h-1.5 bg-white/40 rounded-full"></div>
        </div>

      </div>
    </div>
  );
}
