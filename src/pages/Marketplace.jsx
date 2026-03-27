import React, { useState } from 'react';
import { 
  ShoppingCart, ArrowLeft, Search, Star, 
  Plus, ShoppingBag, Info, X, Trash2, 
  CheckCircle2, MapPin, CreditCard, Zap, Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MEDICINES = [
  { id: 1, name: "Copper Fungicide", price: 450, desc: "Late Blight & Leaf Spot", img: "🧪", cat: "Fungicide", rating: 4.8 },
  { id: 2, name: "Neem Oil Spray", price: 299, desc: "Organic Pest Control", img: "🌿", cat: "Organic", rating: 4.5 },
  { id: 3, name: "Mancozeb 75% WP", price: 580, desc: "Broad Spectrum Protectant", img: "📦", cat: "Fungicide", rating: 4.9 },
  { id: 4, name: "Imidacloprid 17.8%", price: 320, desc: "Sucking Pest Killer", img: "💧", cat: "Insecticide", rating: 4.7 },
  { id: 5, name: "NPK 19:19:19", price: 150, desc: "Water Soluble Fertilizer", img: "🌱", cat: "Nutrients", rating: 4.6 },
  { id: 6, name: "Trichoderma Viride", price: 210, desc: "Bio-Control Agent", img: "🦠", cat: "Organic", rating: 4.9 },
];

const CATEGORIES = ["All", "Fungicide", "Insecticide", "Organic", "Nutrients"];

export default function Marketplace() {
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  
  // --- AUTH CHECK STATE ---
  const [showLoginModal, setShowLoginModal] = useState(false);
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleOpenCart = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    } else {
      setIsCartOpen(true);
    }
  };

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setCart([]);
      setIsCartOpen(false);
    }, 3000);
  };

  const filteredMeds = activeCat === "All" 
    ? MEDICINES 
    : MEDICINES.filter(m => m.cat === activeCat);

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-32 font-sans animate-in fade-in duration-500">
      
      {/* --- 1. STICKY HEADER --- */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2.5 bg-slate-50 rounded-xl text-slate-600 active:scale-90 transition-all">
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">AgroShop</h1>
          </div>
          
          <button 
            onClick={handleOpenCart} // Use the new handler here
            className="relative p-2.5 bg-green-50 rounded-xl text-green-600 active:scale-90 transition-all"
          >
            <ShoppingBag size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-green-500 transition-colors" size={18} />
          <input type="text" placeholder="Search medicines..." className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-700 outline-none" />
        </div>
      </div>

      {/* --- 2. MAIN CONTENT --- */}
      <div className="p-5 space-y-6">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map(cat => (
            <button 
              key={cat} onClick={() => setActiveCat(cat)}
              className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase transition-all border shadow-sm ${activeCat === cat ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-400 border-slate-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filteredMeds.map(med => (
            <div key={med.id} className="bg-white rounded-[2.5rem] p-4 border border-slate-100 shadow-sm flex flex-col relative active:scale-[0.97] transition-all">
              <div className="absolute top-4 left-4 flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-lg text-yellow-700 font-black text-[9px]"><Star size={10} fill="currentColor"/> {med.rating}</div>
              <div className="w-full aspect-square bg-slate-50 rounded-[2rem] flex items-center justify-center text-5xl mb-4">{med.img}</div>
              <div className="flex-1 px-1">
                <p className="text-[8px] font-black text-green-600 uppercase mb-1">{med.cat}</p>
                <h3 className="font-black text-slate-900 text-sm truncate leading-tight">{med.name}</h3>
                <p className="text-[9px] text-slate-400 font-bold line-clamp-2 h-6 leading-tight">{med.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-lg font-black text-slate-900">₹{med.price}</span>
                <button 
                  onClick={() => addToCart(med)}
                  className="bg-slate-900 text-white p-2.5 rounded-xl active:scale-90 transition-all shadow-md shadow-slate-100"
                >
                  <Plus size={18} strokeWidth={3} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- 3. CHECKOUT DRAWER --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative bg-white w-full rounded-t-[3.5rem] max-h-[90vh] overflow-y-auto p-8 animate-in slide-in-from-bottom-full duration-500 shadow-2xl">
            {/* Drawer Content - Same as your existing drawer */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8" />
            <div className="flex justify-between items-center mb-6 px-2">
              <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">My Order</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-400"><X size={20}/></button>
            </div>
            {/* ... [Rest of your cart content: Shipping Info, Item List, Payment, Total] ... */}
            <div className="bg-blue-50/50 border border-blue-100 p-5 rounded-[2rem] mb-6 flex items-start gap-4">
              <div className="bg-white p-2.5 rounded-xl shadow-sm text-blue-600"><MapPin size={18} /></div>
              <div>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Delivering To</p>
                <p className="text-xs font-bold text-slate-700">Jhansi, Uttar Pradesh, 284001</p>
              </div>
            </div>

            <div className="space-y-3 mb-8 max-h-48 overflow-y-auto pr-2">
              {cart.length === 0 ? (
                <p className="text-center text-slate-400 py-6 font-bold uppercase text-[10px] tracking-widest">Cart is Empty</p>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between bg-white border border-slate-50 p-3 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-xl bg-slate-50 w-10 h-10 flex items-center justify-center rounded-xl">{item.img}</span>
                      <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-black text-slate-900">₹{item.price}</span>
                      <button onClick={() => removeFromCart(index)} className="text-red-400 p-1.5 rounded-lg"><Trash2 size={16}/></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mb-8 space-y-3">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Pay via</p>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setPaymentMethod("COD")} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${paymentMethod === "COD" ? "border-green-500 bg-green-50/50" : "border-slate-100"}`}>
                  <CreditCard size={18} className={paymentMethod === "COD" ? "text-green-600" : "text-slate-400"} />
                  <span className={`text-[9px] font-black uppercase ${paymentMethod === "COD" ? "text-green-700" : "text-slate-400"}`}>Cash</span>
                </button>
                <button onClick={() => setPaymentMethod("ONLINE")} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${paymentMethod === "ONLINE" ? "border-green-500 bg-green-50/50" : "border-slate-100"}`}>
                  <Zap size={18} className={paymentMethod === "ONLINE" ? "text-green-600" : "text-slate-400"} />
                  <span className={`text-[9px] font-black uppercase ${paymentMethod === "ONLINE" ? "text-green-700" : "text-slate-400"}`}>UPI</span>
                </button>
              </div>
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <div className="flex justify-between items-center px-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Grand Total</span>
                    <span className="text-2xl font-black text-green-600 italic tracking-tighter leading-none">₹{grandTotal}</span>
                  </div>
                  <button onClick={handleCheckout} disabled={orderSuccess} className={`px-8 py-5 rounded-3xl font-black text-xs uppercase tracking-widest transition-all ${orderSuccess ? 'bg-green-100 text-green-600' : 'bg-slate-900 text-white shadow-xl shadow-slate-200 active:scale-95'}`}>
                    {orderSuccess ? "Processing..." : `Buy (${paymentMethod})`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- LOGIN REQUIRED MODAL --- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[400] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-8 animate-in zoom-in duration-300">
          <div className="bg-white p-10 rounded-[3rem] text-center max-w-sm w-full shadow-2xl relative">
             <button onClick={() => setShowLoginModal(false)} className="absolute top-6 right-6 text-slate-300"><X/></button>
             <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-orange-500"><Lock size={40} /></div>
             <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-2">Login Required</h2>
             <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-relaxed mb-8 px-4">You need an account to buy medicines and fertilizers.</p>
             <button 
                onClick={() => navigate('/auth')}
                className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-green-100 active:scale-95"
             >
                Login Now
             </button>
          </div>
        </div>
      )}

      {/* SUCCESS MESSAGE OVERLAY */}
      {orderSuccess && (
        <div className="fixed inset-0 z-[300] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-8 animate-in zoom-in duration-300">
          <div className="bg-white p-10 rounded-[3rem] text-center max-w-sm w-full shadow-2xl">
            <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-green-500"><CheckCircle2 size={48} /></div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-2">Order Confirmed!</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-relaxed">Your crop care package is arriving in 2 days at Jhansi.</p>
          </div>
        </div>
      )}

      <p className="text-center pb-12 opacity-20 text-[8px] font-black uppercase tracking-[0.5em]">Agroguardian Direct Supply</p>
    </div>
  );
}