import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Upload, History, MapPin, RefreshCcw, ShieldCheck, 
  Droplets, Thermometer, User, X, MessageCircle 
} from "lucide-react";
import Chatbox from "../components/Chatbox";

const Home = () => {
  const navigate = useNavigate();
  const [weather, setWeather] = useState({ 
    temp: null, 
    humidity: null, 
    condition: "", 
    city: "Detecting...", 
    loading: true 
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userName = localStorage.getItem('userName') || "Farmer";
  const userPhoto = localStorage.getItem('userPhoto'); 

  // --- 1. WEATHER & LOCATION LOGIC ---
  useEffect(() => {
    const fetchLocationAndWeather = async (lat, lon) => {
      try {
        const geoResponse = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
        );
        const geoData = await geoResponse.json();
        const detectedCity = geoData.city || geoData.locality || geoData.principalSubdivision || "Unknown Area";

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`
        );
        const weatherData = await weatherResponse.json();

        setWeather({
          temp: Math.round(weatherData.current.temperature_2m),
          humidity: weatherData.current.relative_humidity_2m,
          condition: weatherData.current.weather_code === 0 ? "Clear Sky" : "Cloudy",
          city: detectedCity,
          loading: false
        });
      } catch (error) {
        setWeather(prev => ({ ...prev, loading: false, city: "Location Error" }));
      }
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => fetchLocationAndWeather(pos.coords.latitude, pos.coords.longitude),
      () => fetchLocationAndWeather(25.4484, 78.5685)
    );
  }, []);

  // --- 2. FIXED UPLOAD ACTION HANDLER ---
  const handleAction = (type) => {
    // If logged in, go straight to detection
    if (isLoggedIn) {
      navigate(`/detect?mode=${type}`);
      return;
    }

    // Logic for guests (Limit to 2 scans)
    const scanCount = parseInt(localStorage.getItem('guestScanCount') || '0');
    if (scanCount >= 2) {
      setShowAuthModal(true);
    } else {
      localStorage.setItem('guestScanCount', (scanCount + 1).toString());
      navigate(`/detect?mode=${type}`);
    }
  };

  const getAdvice = () => {
    if (weather.temp > 32) return "High Heat: Avoid midday spraying.";
    return "Conditions are ideal for field work.";
  };

  return (
    <div className="h-[100dvh] overflow-hidden p-4 flex flex-col gap-y-4 bg-slate-50 animate-in fade-in duration-500 relative">
      
      {/* --- PREMIUM HEADER --- */}
      <div className="flex justify-between items-center pt-4 pb-2 shrink-0 px-1">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div 
              onClick={() => navigate('/dashboard')} 
              className="w-14 h-14 bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden flex items-center justify-center cursor-pointer active:scale-95 transition-all ring-4 ring-slate-50"
            >
              {userPhoto ? (
                <img src={userPhoto} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="text-green-600" size={26} />
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-slate-50 rounded-full shadow-sm animate-pulse"></div>
          </div>

          <div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] leading-none mb-1.5 opacity-70">
              {new Date().getHours() < 12 ? "Good Morning ☀️" : "Good Evening 🌙"}
            </p>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none uppercase truncate max-w-[160px]">
                {isLoggedIn ? userName.split(' ')[0] : "Agro Farmer"}
              </h1>
              {isLoggedIn && (
                <div className="bg-green-100 text-green-700 p-1 rounded-md">
                  <ShieldCheck size={12} strokeWidth={3} />
                </div>
              )}
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/history')} 
          className="relative p-3.5 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-400 active:scale-90 transition-all"
        >
          <History size={22} />
          <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
        </button>
      </div>

      {/* --- WEATHER WIDGET --- */}
      <div className={`rounded-[2.5rem] p-6 text-white shadow-2xl relative overflow-hidden transition-all duration-700 shrink-0 ${weather.temp > 30 ? 'bg-gradient-to-br from-orange-500 to-red-600' : 'bg-gradient-to-br from-green-600 to-green-700'}`}>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
               <MapPin size={12} className="text-white/70 animate-bounce" />
               <span className="font-bold tracking-wide uppercase text-[9px] opacity-90">{weather.city}</span>
            </div>
            {weather.loading && <RefreshCcw size={12} className="animate-spin opacity-50" />}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-black tracking-tighter leading-none">{weather.loading ? "--" : `${weather.temp}°C`}</span>
            <span className="text-white/80 font-bold text-xs uppercase">{weather.condition}</span>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 bg-white/20 px-3 py-2 rounded-xl backdrop-blur-md border border-white/10">
             <ShieldCheck size={14} />
             <p className="text-[11px] font-bold leading-tight">{weather.loading ? "Locating Farm..." : getAdvice()}</p>
          </div>
          <div className="flex gap-6 mt-6 border-t border-white/10 pt-4 opacity-80">
            <div className="flex items-center gap-1.5"><Droplets size={14} /><span className="text-[11px] font-bold">{weather.humidity || "0"}% Humidity</span></div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold"><Thermometer size={14} /> Field Safe</div>
          </div>
        </div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </div>

      {/* --- ACTION SECTION --- */}
      <div className="shrink-0 flex flex-col gap-y-4">
        <button 
          onClick={() => handleAction('upload')}
          className="w-full bg-gray-900 text-white py-6 rounded-[2.2rem] shadow-xl active:scale-[0.98] transition-all font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-4 border-b-4 border-gray-700"
        >
          <Upload size={24} strokeWidth={3} />
          Upload Crop
        </button>
      </div>

      {/* --- CHAT TRIGGER --- */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-24 right-6 w-16 h-16 flex items-center justify-center animate-bounce z-[400] active:scale-90 transition-transform"
        >
          <MessageCircle size={48} className="text-slate-900 drop-shadow-lg" fill="#22c55e" />
        </button>
      )}

      <Chatbox isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* --- AUTH MODAL --- */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[500] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-sm relative animate-in zoom-in duration-300 shadow-2xl text-center">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-8 right-8 text-slate-400"><X /></button>
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
              <User size={40} />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight mb-2 uppercase">Limit Reached</h2>
            <p className="text-gray-500 text-xs font-medium leading-relaxed mb-8 px-4">Register your farm account to unlock unlimited high-accuracy AI scans.</p>
            <button 
              onClick={() => navigate('/auth')} 
              className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-green-100"
            >
              Get Full Access
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;