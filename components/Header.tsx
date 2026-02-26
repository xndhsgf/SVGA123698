
import React, { useState } from 'react';
import { AppSettings, UserRecord } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
  onLogoClick: () => void;
  isAdmin?: boolean;
  currentUser?: UserRecord | null;
  onAdminToggle?: () => void;
  onLogout?: () => void;
  isAdminOpen?: boolean;
  onBatchOpen?: () => void;
  onStoreOpen?: () => void;
  onConverterOpen?: () => void;
  currentTab?: 'svga' | 'batch' | 'store' | 'converter';
}

export const Header: React.FC<HeaderProps> = ({ 
  onLogoClick, currentUser, onBatchOpen, onStoreOpen, onConverterOpen, currentTab, onAdminToggle, onLogout 
}) => {
  const { language, setLanguage } = useLanguage();
  // Mock settings for header display
  const [settings] = useState<AppSettings>({
    appName: 'SVGA Armed Designer',
    logoUrl: '',
    backgroundUrl: '',
    isRegistrationOpen: true,
    costs: { svgaProcess: 5, batchCompress: 20, vipPrice: 1000 }
  });

  const getSubStatus = () => {
    return "VIP ACCESS";
  };

  const isSubscriptionActive = () => {
      return true;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/5 backdrop-blur-2xl bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
        <div 
          className="flex items-center gap-3 cursor-pointer group shrink-0"
          onClick={onLogoClick}
        >
          {settings.logoUrl ? (
            <img src={settings.logoUrl} alt="Logo" className="h-9 w-auto object-contain transition-transform group-hover:scale-110" />
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-lg italic">S</span>
            </div>
          )}
          <div className="flex flex-col hidden xs:flex">
            <span className="text-base sm:text-lg font-black text-white tracking-tighter leading-none">{settings.appName}</span>
            <span className="text-[7px] font-black text-slate-500 uppercase tracking-[0.4em] mt-0.5">Quantum Suite</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-hidden">
          {currentUser && (
            <div className="hidden md:flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-2xl px-4 py-2">
               <div className="text-right">
                  <div className={`font-black text-[9px] uppercase leading-none ${isSubscriptionActive() ? 'text-emerald-400' : 'text-red-400'}`}>
                    {getSubStatus()}
                  </div>
                  <div className="text-[7px] font-bold text-slate-500 uppercase tracking-widest mt-1">حالة العضوية</div>
               </div>
               {(currentUser.isVIP || currentUser.role === 'admin') && (
                 <div 
                    onClick={currentUser.role === 'admin' ? onAdminToggle : undefined}
                    className={`w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20 ${currentUser.role === 'admin' ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
                 >
                    <span className="text-white text-[10px] font-black">{currentUser.role === 'admin' ? 'ADM' : 'VIP'}</span>
                 </div>
               )}
               <button onClick={onLogout} className="p-2 text-slate-500 hover:text-red-400 transition-colors" title="تسجيل الخروج">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
               </button>
            </div>
          )}

          <nav className="flex items-center gap-2 border-r border-white/5 pr-4 mr-2">
            <button 
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="px-3 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all text-slate-500 hover:text-white border border-transparent hover:border-white/10"
            >
              {language === 'ar' ? 'EN' : 'AR'}
            </button>
            <button onClick={onLogoClick} className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${currentTab === 'svga' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-500 hover:text-white'}`}>SVGA</button>
            <button onClick={onConverterOpen} className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${currentTab === 'converter' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-500 hover:text-white'}`}>Converter</button>
            <button onClick={onBatchOpen} className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${currentTab === 'batch' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'text-slate-500 hover:text-white'}`}>Compressor</button>
            <button onClick={onStoreOpen} className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${currentTab === 'store' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-white'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </button>
          </nav>
        </div>
      </div>

      <style>{`
        .shadow-glow-amber { box-shadow: 0 0 15px rgba(245, 158, 11, 0.4); }
        .shadow-glow-sky { box-shadow: 0 0 20px rgba(14, 165, 233, 0.4); }
      `}</style>
    </header>
  );
};
