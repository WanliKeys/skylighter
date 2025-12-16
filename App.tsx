import React, { useState, useEffect } from 'react';
import StarBackground from './components/StarBackground';
import FireworkPreview from './components/FireworkPreview';
import { FIREWORK_OPTIONS, getIconComponent } from './constants';
import { igniteFirework, getRemainingCount } from './services/fireworkService';
import { FireworkId, ViewState } from './types';
import { Loader2, Sparkles, AlertCircle, ChevronRight, Flower, Check, Flame } from 'lucide-react';

const App: React.FC = () => {
  // --- State Management ---
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedFireworkId, setSelectedFireworkId] = useState<FireworkId | null>(null);
  const [isIgniting, setIsIgniting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [remainingCount, setRemainingCount] = useState<number>(3);

  // Initialize remaining count on mount
  useEffect(() => {
    setRemainingCount(getRemainingCount());
  }, []);

  // --- Handlers ---

  const handleStart = () => {
    setView('SELECT');
    setErrorMsg(null);
  };

  const handleSelect = (id: FireworkId) => {
    setSelectedFireworkId(id);
    setErrorMsg(null);
  };

  const handleIgnite = async () => {
    if (!selectedFireworkId) {
      setErrorMsg("请先选择一种烟花样式");
      return;
    }

    setIsIgniting(true);
    setErrorMsg(null);

    try {
      const result = await igniteFirework(selectedFireworkId);
      
      if (result.success) {
        setSuccessMsg(result.message);
        if (typeof result.remainingCount === 'number') {
          setRemainingCount(result.remainingCount);
        }
        setView('SUCCESS');
        setSelectedFireworkId(null); // Reset selection
      } else {
        setErrorMsg(result.message);
      }
    } catch (e) {
      setErrorMsg("网络开小差了，请稍后重试");
    } finally {
      setIsIgniting(false);
    }
  };

  const handleRetry = () => {
    if (remainingCount > 0) {
      setView('SELECT');
      setErrorMsg(null);
    }
  };

  // --- Render Views ---

  // 1. Home View (New Year Theme)
  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-6 py-6 text-center animate-in fade-in zoom-in duration-500 select-none relative z-10">
      
      {/* Decorative Year Badge */}
      <div className="absolute top-12 animate-float-slow">
        <div className="bg-red-900/40 border border-gold-400/30 px-4 py-1 rounded-full backdrop-blur-md">
           <span className="text-gold-400 font-serif tracking-widest text-sm font-bold">✨ HAPPY NEW YEAR ✨</span>
        </div>
      </div>

      {/* Glass Card Container - Red tinted */}
      <div className="w-full max-w-sm bg-gradient-to-b from-slate-900/60 to-red-950/40 backdrop-blur-xl border border-red-500/20 rounded-[2rem] p-8 shadow-[0_0_40px_rgba(220,38,38,0.15)] relative overflow-hidden flex flex-col items-center mt-6">
        
        {/* Subtle Shine Effect */}
        <div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

        {/* Icon */}
        <div className="mb-6 relative z-10 mt-2">
          <div className="relative">
             <div className="absolute inset-0 bg-red-500/30 blur-2xl rounded-full animate-pulse-fast"></div>
             <div className="relative bg-gradient-to-br from-red-600 to-red-800 p-4 rounded-2xl shadow-lg border border-red-400/30">
                <Sparkles className="w-12 h-12 text-gold-400 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
             </div>
          </div>
        </div>
        
        {/* Text Content */}
        <h1 className="relative z-10 text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-400 to-white mb-4 tracking-wider drop-shadow-sm">
          新春祈福<br/>
          <span className="text-2xl mt-2 block font-normal text-white">点亮你的烟花</span>
        </h1>
        
        <p className="relative z-10 text-red-100/80 text-lg mb-10 leading-relaxed font-light">
          愿星河长明，岁岁常安<br/>
          发送弹幕，让心愿在大屏绽放
        </p>

        {/* Action Button - Premium Style */}
        <button
          onClick={handleStart}
          className="relative z-10 w-full group py-5 px-6 rounded-full overflow-hidden transition-all duration-300 transform active:scale-95 shadow-[0_8px_30px_rgba(220,38,38,0.5)] hover:shadow-[0_10px_40px_rgba(234,88,12,0.6)]"
        >
          {/* 1. Shimmering Base Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 bg-[length:200%_auto] animate-shimmer opacity-100"></div>
          
          {/* 2. Glass Gloss (Top) */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent opacity-50"></div>
          
          {/* 3. Depth Shadow (Bottom) */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
          
          {/* 4. Inner Ring */}
          <div className="absolute inset-0 rounded-full border border-white/20 ring-1 ring-white/10"></div>

          {/* Label Content */}
          <div className="relative z-20 flex items-center justify-center gap-3">
            <span className="text-xl font-bold text-white tracking-[0.2em] text-shadow-sm">立即祈福</span>
            <div className="bg-white/20 p-1 rounded-full group-hover:bg-white/30 transition-colors">
              <ChevronRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </button>

      </div>
      
      {/* Footer Text */}
      <p className="mt-8 text-xs text-slate-400/60 font-medium tracking-wide">
        * 活动仅限现场参与，播放可能有少许延迟
      </p>
    </div>
  );

  // 2. Selection View
  const renderSelect = () => {
    const selectedOption = FIREWORK_OPTIONS.find(fw => fw.id === selectedFireworkId);

    return (
      <div className="flex flex-col min-h-[100dvh] pt-4 pb-36 px-4 animate-in slide-in-from-right duration-300 select-none">
        
        {/* Header Info */}
        <div className="flex justify-between items-center mb-6 pt-safe px-1">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">选择样式</h2>
            <p className="text-xs text-slate-400 mt-1">定制属于你的那一束光</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            <Flame size={14} className="text-orange-500 fill-orange-500 animate-pulse" />
            <span className="text-slate-300 text-xs">剩余:</span>
            <span className="text-white font-bold text-sm font-mono">{remainingCount}</span>
          </div>
        </div>

        {/* Dynamic Preview Box */}
        <FireworkPreview 
          selectedId={selectedFireworkId} 
          colorClass={selectedOption ? selectedOption.color : ''} 
        />

        {/* Options Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 pb-4">
          {FIREWORK_OPTIONS.map((fw) => {
            const isSelected = selectedFireworkId === fw.id;
            return (
              <button
                key={fw.id}
                onClick={() => handleSelect(fw.id)}
                className={`relative flex flex-col p-4 rounded-2xl transition-all duration-300 border backdrop-blur-md overflow-hidden group text-left touch-manipulation active:scale-98 ${
                  isSelected 
                    ? 'bg-gradient-to-br from-red-900/80 to-red-950/80 border-gold-500/50 shadow-[0_0_20px_rgba(234,179,8,0.15)] translate-y-[-2px]' 
                    : 'bg-slate-800/40 border-white/5 hover:bg-slate-800/60 hover:border-white/10'
                }`}
              >
                {/* Background Decor */}
                {isSelected && (
                   <div className="absolute -right-4 -top-4 w-20 h-20 bg-gold-500/10 rounded-full blur-xl"></div>
                )}

                {/* Top Row: Icon + Checkmark */}
                <div className="flex justify-between items-start mb-3 w-full relative z-10">
                  <div className={`p-2.5 rounded-xl transition-colors duration-300 ${
                    isSelected ? 'bg-gold-500/20 text-gold-400 shadow-inner' : 'bg-slate-700/30 text-slate-400 group-hover:text-slate-300'
                  }`}>
                    {getIconComponent(fw.iconName, "w-6 h-6")}
                  </div>
                  {isSelected && (
                    <div className="bg-gold-500 text-red-900 rounded-full p-0.5 animate-in zoom-in duration-200 shadow-sm">
                      <Check size={12} strokeWidth={4} />
                    </div>
                  )}
                </div>
                
                {/* Text Content */}
                <div className="relative z-10">
                   <h3 className={`font-bold text-base mb-1 transition-colors ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                     {fw.name}
                   </h3>
                   <p className={`text-[11px] leading-tight transition-colors ${isSelected ? 'text-red-100/80' : 'text-slate-500'}`}>
                     {fw.description}
                   </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sticky Action Area */}
        <div className="fixed bottom-0 left-0 right-0 pt-6 pb-6 px-5 pb-safe z-50">
          {/* Gradient mask for smooth scroll fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/95 to-transparent backdrop-blur-[1px] -top-10 h-[calc(100%+40px)] z-0 pointer-events-none"></div>

          <div className="relative z-10 max-w-md mx-auto">
            {errorMsg && (
              <div className="mb-3 flex items-center justify-center gap-2 text-red-100 bg-red-900/90 backdrop-blur-md py-3 px-4 rounded-xl text-sm border border-red-500/40 animate-in fade-in slide-in-from-bottom-2 shadow-lg">
                <AlertCircle size={16} className="text-red-300"/>
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              onClick={handleIgnite}
              disabled={isIgniting || !selectedFireworkId}
              className={`
                group relative w-full py-4 px-6 rounded-full font-bold text-lg transition-all duration-300 transform
                flex items-center justify-center overflow-hidden
                ${selectedFireworkId 
                  ? 'shadow-[0_8px_30px_rgba(220,38,38,0.5)] hover:shadow-[0_8px_40px_rgba(234,88,12,0.6)] active:scale-[0.98] translate-y-0' 
                  : 'bg-slate-800/50 shadow-none cursor-not-allowed opacity-60 translate-y-0'
                }
              `}
            >
              {selectedFireworkId && (
                <>
                   {/* 1. Base Gradient with Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 bg-[length:200%_auto] animate-shimmer opacity-100"></div>
                  
                  {/* 2. Top Gloss Shine (Glass effect) */}
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent opacity-60"></div>
                  
                  {/* 3. Bottom Depth Shadow */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
                  
                  {/* 4. Border Ring (Inner Glow) */}
                  <div className="absolute inset-0 rounded-full border border-white/20 ring-1 ring-white/10"></div>
                </>
              )}

              {/* Label */}
              <div className="relative z-10 flex items-center gap-2">
                {isIgniting ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5 text-white/90" />
                    <span className="text-white/90 tracking-widest">能量传输中...</span>
                  </>
                ) : (
                  <>
                    <span className={`tracking-[0.15em] ${selectedFireworkId ? 'text-white text-shadow-sm' : 'text-slate-500'}`}>
                       {selectedFireworkId ? '点燃烟花 · 发送祝福' : '请选择烟花样式'}
                    </span>
                    {selectedFireworkId && <Sparkles className="w-5 h-5 text-yellow-200 animate-pulse" />}
                  </>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 3. Success View
  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] px-6 text-center animate-in zoom-in duration-300 select-none">
      
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center animate-bounce-slow backdrop-blur-sm ring-1 ring-red-500/30">
           <Flower className="w-12 h-12 text-red-400 drop-shadow-lg" />
        </div>
        {/* Decorative particles */}
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-gold-400 rounded-full animate-ping shadow-[0_0_10px_rgba(250,204,21,0.8)]"></div>
        <div className="absolute bottom-0 -left-2 w-2 h-2 bg-orange-400 rounded-full animate-ping delay-300 shadow-[0_0_10px_rgba(251,146,60,0.8)]"></div>
      </div>

      <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-orange-300 mb-3 drop-shadow-lg">
        {successMsg || "新年祈福成功！"}
      </h2>
      
      <div className="bg-gradient-to-b from-red-900/40 to-slate-900/40 rounded-2xl p-6 backdrop-blur-xl border border-red-500/20 w-full max-w-sm my-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent"></div>
        <p className="text-red-100 text-lg mb-3 font-medium">
          您的烟花已加入新年庆典队列
        </p>
        <p className="text-slate-400 text-sm leading-relaxed">
          请抬头关注现场大屏<br/>
          <span className="text-xs opacity-75 block mt-1">（新年许愿人数较多，请耐心等待绽放）</span>
        </p>
      </div>

      {remainingCount > 0 ? (
        <div className="space-y-4 w-full max-w-xs pb-safe z-10">
          <button
            onClick={handleRetry}
            className="w-full bg-slate-800/60 hover:bg-slate-700/60 text-white border border-slate-600/50 font-semibold py-4 px-6 rounded-full transition-all active:scale-95 backdrop-blur-md shadow-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-gold-400" />
            再点一束 (剩余 {remainingCount} 次)
          </button>
        </div>
      ) : (
        <div className="p-5 bg-slate-800/40 backdrop-blur-md rounded-xl border border-slate-700/30 w-full max-w-xs pb-safe shadow-lg">
          <p className="text-slate-400 text-sm">
            今日祈福次数已用完<br/>祝您新年快乐，万事如意！
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className="relative min-h-[100dvh] font-sans selection:bg-red-500/30">
      <StarBackground />
      
      <main className="relative z-10 container mx-auto max-w-md">
        {view === 'HOME' && renderHome()}
        {view === 'SELECT' && renderSelect()}
        {view === 'SUCCESS' && renderSuccess()}
      </main>
    </div>
  );
};

export default App;