import React from 'react';
import { LockKeyhole, ArrowRight, AlertCircle, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ErrorLoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Animated Icon Container */}
        <div className="relative mb-8 flex justify-center">
          <div className="absolute inset-0 bg-red-100 rounded-full scale-150 blur-xl opacity-50 animate-pulse"></div>
          <div className="relative bg-white p-6 rounded-3xl shadow-xl border border-slate-100">
            <LockKeyhole className="w-12 h-12 text-red-500" />
            <AlertCircle className="w-5 h-5 text-red-600 absolute bottom-4 right-4 animate-bounce" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
          Error to Load Projects
        </h1>
        <p className="text-slate-500 mb-10 leading-relaxed">
          We couldn't retrieve your data because your session has expired or you aren't authenticated. 
          <span className="block font-semibold text-slate-700 mt-2">Please Login to your Account to continue.</span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {/* Primary Action: Login */}
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-emerald-200"
          >
            Login to Account
            <ArrowRight className="w-5 h-5" />
          </button>
          
          {/* Secondary Action: Go Home */}
          <button 
            onClick={() => navigate('/home')}
            className="flex items-center justify-center gap-2 w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold py-4 px-6 rounded-xl transition-all duration-300"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>

          {/* Tertiary Action: Refresh */}
          <button 
            onClick={() => window.location.reload()}
            className="text-slate-400 hover:text-slate-600 text-sm font-medium transition-colors py-2 mt-2"
          >
            Try Refreshing Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorLoginPage;