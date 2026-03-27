import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Trash2, Calendar, ChevronRight, 
  Info, Leaf, ShieldAlert, Activity, Search 
} from 'lucide-react';
import { useHistory } from '../hooks/useHistory';

const History = () => {
  const navigate = useNavigate();
  const { history } = useHistory();

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to delete all saved scans?")) {
      localStorage.removeItem('agro_history');
      window.location.reload(); 
    }
  };

  // Calculate some quick stats for the user
  const totalScans = history.length;
  const healthyScans = history.filter(item => item.confidence > 90).length;
  const criticalIssues = history.filter(item => item.infection_area > 10).length;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans animate-in fade-in duration-500">
      
      {/* --- 1. STICKY HEADER --- */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 p-5">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/')} 
            className="p-3 bg-slate-50 text-slate-600 rounded-2xl active:scale-90 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="text-center">
              <h1 className="text-sm font-black uppercase tracking-widest text-slate-900">Scan Records</h1>
              <p className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.2em]">Farm Diagnostics History</p>
          </div>
          <button 
            onClick={clearHistory} 
            className="p-3 bg-red-50 text-red-500 rounded-2xl active:scale-90 transition-all border border-red-100"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="p-5 space-y-6">
        
        {/* --- 2. STATS OVERVIEW --- */}
        {history.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Total</p>
                <p className="text-xl font-black text-slate-900 leading-none">{totalScans}</p>
            </div>
            <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <p className="text-[8px] font-black text-green-500 uppercase mb-1">Healthy</p>
                <p className="text-xl font-black text-green-600 leading-none">{healthyScans}</p>
            </div>
            <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <p className="text-[8px] font-black text-red-400 uppercase mb-1">Alerts</p>
                <p className="text-xl font-black text-red-500 leading-none">{criticalIssues}</p>
            </div>
          </div>
        )}

        {/* --- 3. HISTORY LIST --- */}
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center shadow-inner mb-6">
              <Activity size={40} className="text-slate-200" />
            </div>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">No Records Found</h2>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-2 mb-8 px-10 leading-relaxed">
              Your diagnostic history is empty. Start scanning your crops to see insights here.
            </p>
            <button 
              onClick={() => navigate('/detect?mode=camera')}
              className="bg-green-600 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-green-100 active:scale-95 transition-all"
            >
              Start First Scan
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 italic">Recent Diagnoses</p>
            
            {history.map((item) => (
              <div 
                key={item.id} 
                onClick={() => navigate(`/detect?mode=result&id=${item.id}`)}
                className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center gap-4 active:scale-[0.98] transition-all cursor-pointer group"
              >
                {/* Thumbnail Image */}
                <div className="relative w-20 h-20 flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt="Scan" 
                    className="w-full h-full object-cover rounded-[1.5rem] shadow-inner border-2 border-slate-50" 
                  />
                  {item.infection_area > 10 ? (
                    <div className="absolute -top-1 -right-1 bg-red-500 p-1.5 rounded-full border-2 border-white shadow-sm animate-pulse">
                      <ShieldAlert size={8} className="text-white" />
                    </div>
                  ) : (
                    <div className="absolute -top-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white shadow-sm"></div>
                  )}
                </div>

                {/* Information */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {item.freshness || 90}% Fresh
                    </span>
                    <div className="flex items-center gap-1 text-[8px] font-bold text-slate-300 uppercase">
                      <Calendar size={8} />
                      {item.date}
                    </div>
                  </div>
                  <h3 className="font-black text-slate-800 text-lg leading-tight tracking-tighter group-hover:text-green-600 transition-colors">
                    {item.disease}
                  </h3>
                  
                  {/* Confidence Meter */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${item.confidence > 80 ? 'bg-green-500' : 'bg-orange-400'}`}
                        style={{ width: `${item.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-[9px] font-black text-slate-400 tracking-tighter italic">
                      {item.confidence}% Match
                    </span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 rounded-xl text-slate-300 group-hover:bg-green-50 group-hover:text-green-600 transition-all">
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- 4. FOOTER INFO --- */}
        <div className="bg-slate-200/40 p-6 rounded-[2.5rem] text-center">
            <div className="bg-white w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                <Info size={16} className="text-slate-400" />
            </div>
            <p className="text-[9px] font-bold text-slate-400 leading-relaxed uppercase tracking-widest px-4">
              Diagnostic data is encrypted and stored locally. Your farm privacy is protected by AgroGuardian AI.
            </p>
        </div>
      </div>
    </div>
  );
};

export default History;