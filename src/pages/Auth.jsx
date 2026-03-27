import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Phone, ArrowRight, ShieldCheck, Eye } from 'lucide-react';
import logo from '/src/assets/logo.png'; 

// --- FIREBASE IMPORTS ---
import { auth, googleProvider } from '../firebase'; // Ensure this path matches your firebase.js
import { signInWithPopup, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

export default function Auth({ onLogin }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [method, setMethod] = useState('email'); 
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");

  // --- GOOGLE AUTH LOGIC ---
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Extract REAL data from Google
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userName', user.displayName);
      localStorage.setItem('userEmail', user.email);
      localStorage.setItem('userPhoto', user.photoURL);
      
      onLogin(); 
      navigate('/');
    } catch (error) {
      console.error("Google Login Failed:", error.message);
    }
  };

  // --- PHONE AUTH LOGIC ---
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible'
      });
    }
  };

  const handlePhoneSignIn = async (e) => {
    e.preventDefault();
    setupRecaptcha();
    const appVerifier = window.recaptchaVerifier;
    
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      window.confirmationResult = confirmationResult;
      setShowOtpScreen(true);
    } catch (error) {
      console.error("SMS Failed:", error.message);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const result = await window.confirmationResult.confirm(otpCode);
      const user = result.user;

      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userName', "Verified Farmer");
      localStorage.setItem('userPhone', user.phoneNumber);
      
      onLogin();
      navigate('/');
    } catch (error) {
      alert("Invalid OTP Code");
    }
  };

  return (
    <div className="h-[100dvh] overflow-hidden bg-white flex flex-col relative font-sans">
      {/* Container for invisible recaptcha */}
      <div id="recaptcha-container"></div>

      <div className="relative pt-10 pb-4 flex flex-col items-center shrink-0">
        <img src={logo} alt="Logo" className="h-20 w-20 object-contain drop-shadow-md" />
        <h1 className="text-2xl font-black text-gray-900 uppercase">Agroguardian</h1>
      </div>

      <div className="flex-1 px-8 flex flex-col justify-start">
        <div className="mb-6 text-center">
            <h2 className="text-2xl font-black text-gray-900">
              {showOtpScreen ? "Verify Phone" : isLogin ? "Welcome Back" : "Register"}
            </h2>
        </div>

        {/* --- PILL TOGGLE --- */}
        {!showOtpScreen && (
          <div className="bg-gray-100 p-1 rounded-2xl flex mb-6">
            <button 
              onClick={() => setMethod('email')}
              className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${method === 'email' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}
            >Email ID</button>
            <button 
              onClick={() => setMethod('phone')}
              className={`flex-1 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all ${method === 'phone' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}
            >Mobile OTP</button>
          </div>
        )}

        {/* --- GOOGLE LOGIN --- */}
        {method === 'email' && !showOtpScreen && (
          <button onClick={handleGoogleLogin} className="w-full bg-white border border-gray-100 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-sm mb-6">
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            <span className="text-xs font-bold text-gray-600">Continue with Google</span>
          </button>
        )}

        {/* --- DYNAMIC FORM --- */}
        <form onSubmit={showOtpScreen ? handleVerifyOtp : (method === 'phone' ? handlePhoneSignIn : (e) => e.preventDefault())} className="space-y-4">
            {showOtpScreen ? (
              <input 
                type="text" placeholder="Enter 6-digit OTP" 
                value={otpCode} onChange={(e) => setOtpCode(e.target.value)}
                className="w-full p-4 bg-gray-50 rounded-2xl text-center font-bold" 
              />
            ) : method === 'email' ? (
              <div className="space-y-3">
                <input type="email" placeholder="Email Address" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold" />
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} placeholder="Password" className="w-full p-4 bg-gray-50 rounded-2xl outline-none font-bold" />
                  <Eye onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-gray-300" size={18} />
                </div>
              </div>
            ) : (
              <input 
                type="tel" placeholder="+91 Mobile Number" 
                value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full p-4 bg-gray-50 rounded-2xl font-bold" 
              />
            )}

            <button type="submit" className="w-full bg-gray-900 text-white py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest">
              {showOtpScreen ? "Verify OTP" : "Continue"}
            </button>
        </form>
      </div>

      <footer className="py-8 flex flex-col items-center">
          <div className="flex items-center gap-2 text-gray-300 font-bold text-[8px] uppercase tracking-widest">
            <ShieldCheck size={12} className="text-green-500" /> Secured by Firebase AI
          </div>
      </footer>
    </div>
  );
}