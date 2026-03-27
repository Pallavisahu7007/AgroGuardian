import React, { useEffect } from 'react';
import { Sprout } from 'lucide-react';
import logo from '/src/assets/logo.png'; 

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000); 
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[100] overflow-hidden">
      {/* Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-70"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-70"></div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-8 scale-110">
          {logo ? (
            <img src={logo} alt="Logo" className="h-32 w-32 object-contain" />
          ) : (
            <div className="bg-green-100 p-6 rounded-3xl">
               <Sprout size={64} className="text-green-600 animate-bounce" />
            </div>
          )}
        </div>
        
        <h1 className="text-4xl font-black text-green-700 tracking-tighter uppercase">
          AGROGUARDIAN
        </h1>
        
        <div className="mt-8 w-56 h-1.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
          <div className="bg-green-600 h-full animate-progress-grow shadow-[0_0_10px_rgba(22,163,74,0.4)]"></div>
        </div>
        
        <p className="text-gray-400 mt-6 font-medium tracking-wide text-sm">
          Smart Farming • Better Yield
        </p>
      </div>
    </div>
  );
}