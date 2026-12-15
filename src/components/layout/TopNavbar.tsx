import React, { useState } from 'react';
import {
  Crosshair,
  Download,
  Lock,
  Share2,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';
import { ActiveTab } from '../../types/scorecer';
import { ScorecerLogo } from '../common/ScorecerLogo';
import { SpoilerDelayOption } from '../../services/pwaSpoilerShieldService';
import { isProtectedTab } from '../../services/authService';

export const TopNavbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    uiLanguage,
    setUiLanguage,
    user,
    isAuthenticated,
    openAuthModal,
    spoilerDelaySeconds,
    setSpoilerDelaySeconds,
    bufferedAlerts,
    installPwaApp,
    shareCurrentDeepLink,
    pureTacticalMode,
    togglePureTacticalMode,
    setIsStoreReadinessOpen,
    investorDemoMode,
  } = useScorecer();

  const isFr = uiLanguage === 'fr';
  const [isPrefsOpen, setIsPrefsOpen] = useState<boolean>(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'vision', label: isFr ? 'Produit' : 'Product' },
    { id: 'match-center', label: isFr ? 'Matchs en direct' : 'Live Matches' },
    { id: 'ai-hub', label: isFr ? 'Studio IA' : 'AI Studio' },
    { id: 'social-squads', label: 'Squads' },
    { id: 'o2o-local', label: isFr ? 'Soirées Match' : 'Watch Parties' },
    { id: 'discover', label: isFr ? 'Découvrir' : 'Discover' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#050D08]/95 backdrop-blur-md border-b border-[#162B1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Sc⚽recer Brand Logo */}
        <button
          onClick={() => {
            setActiveTab('vision');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center cursor-pointer hover:opacity-90 transition-opacity shrink-0"
        >
          <ScorecerLogo size="md" />
        </button>

        {/* Center: Clean Editorial Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const locked = !isAuthenticated && isProtectedTab(item.id);
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-sm font-medium transition-colors cursor-pointer relative py-1 inline-flex items-center gap-1.5 ${
                  isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {locked && (
                  <Lock className="w-3 h-3 text-slate-400/80 shrink-0" />
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8FF01] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Streamlined Fan Controls (EN/FR + Compact Match Preferences Menu + Auth) */}
        <div className="flex items-center gap-2 sm:gap-2.5 relative">
          {/* Compact Matchday Preferences Popover (Houses Pure Tactical, Spoiler Shield, Share & Install) */}
          <div className="relative">
            <button
              onClick={() => setIsPrefsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                pureTacticalMode || spoilerDelaySeconds > 0 || isPrefsOpen
                  ? 'bg-[#0F2417] text-[#B8FF01] border-[#B8FF01]/50'
                  : 'bg-[#0B1A11] text-slate-300 border-[#1A3324] hover:text-white'
              }`}
              title={isFr ? 'Préférences de match' : 'Matchday preferences'}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">
                {pureTacticalMode
                  ? isFr
                    ? 'Tactique ON'
                    : 'Tactical ON'
                  : spoilerDelaySeconds > 0
                  ? `+${spoilerDelaySeconds}s`
                  : isFr
                  ? 'Options'
                  : 'Options'}
              </span>
              {bufferedAlerts.length > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-[#B8FF01] text-[#050D08] font-mono text-[10px] font-bold">
                  {bufferedAlerts.length}
                </span>
              )}
            </button>

            {isPrefsOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsPrefsOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#08140C] border border-[#1E3B29] shadow-2xl p-4 z-50 space-y-4 text-xs">
                  {/* Pure Tactical Mode */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-white flex items-center gap-1.5">
                        <Crosshair className="w-3.5 h-3.5 text-[#00F59B]" />
                        <span>
                          {isFr ? 'Mode Tactique Pur' : 'Pure Tactical Mode'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {isFr
                          ? 'Masque le chat & les défis FanScore'
                          : 'Hides social chat & FanScore cards'}
                      </p>
                    </div>
                    <button
                      onClick={() => togglePureTacticalMode()}
                      className={`px-3 py-1 rounded-lg font-mono font-bold text-[11px] cursor-pointer ${
                        pureTacticalMode
                          ? 'bg-[#00F59B] text-[#050D08]'
                          : 'bg-[#050D08] text-slate-300 border border-[#1A3324]'
                      }`}
                    >
                      {pureTacticalMode ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Spoiler Shield */}
                  <div className="space-y-1.5 pt-3 border-t border-[#162B1E]">
                    <div className="flex items-center gap-1.5 font-semibold text-white">
                      <Shield className="w-3.5 h-3.5 text-[#B8FF01]" />
                      <span>
                        {isFr
                          ? 'Bouclier Anti-Spoiler TV'
                          : 'TV Stream Spoiler Shield'}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 font-mono">
                      {([0, 15, 30, 60] as SpoilerDelayOption[]).map((sec) => (
                        <button
                          key={sec}
                          onClick={() => setSpoilerDelaySeconds(sec)}
                          className={`py-1.5 rounded-lg border text-[11px] cursor-pointer ${
                            spoilerDelaySeconds === sec
                              ? 'bg-[#B8FF01] text-[#050D08] border-[#B8FF01] font-bold'
                              : 'bg-[#050D08] text-slate-300 border-[#162B1E] hover:text-white'
                          }`}
                        >
                          {sec === 0 ? 'Live' : `+${sec}s`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions: Share & Install PWA */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#162B1E]">
                    <button
                      onClick={() => {
                        shareCurrentDeepLink();
                        setIsPrefsOpen(false);
                      }}
                      className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#050D08] hover:bg-[#0E2215] border border-[#162B1E] text-slate-200 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#B8FF01]" />
                      <span>{isFr ? 'Partager' : 'Share Link'}</span>
                    </button>
                    <button
                      onClick={() => {
                        installPwaApp();
                        setIsPrefsOpen(false);
                      }}
                      className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-[#050D08] hover:bg-[#0E2215] border border-[#162B1E] text-slate-200 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#B8FF01]" />
                      <span>{isFr ? 'Installer' : 'Install App'}</span>
                    </button>
                  </div>

                  {investorDemoMode && (
                    <button
                      onClick={() => {
                        setIsStoreReadinessOpen(true);
                        setIsPrefsOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#0B1A11] border border-[#00D4FF]/40 text-[#00D4FF] font-mono text-[11px] cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Store Launch Readiness HUD</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* EN / FR Switcher */}
          <div className="inline-flex items-center rounded-lg bg-[#0B1A11] border border-[#1A3324] p-0.5 text-xs font-mono">
            <button
              onClick={() => setUiLanguage('en')}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                uiLanguage === 'en'
                  ? 'bg-[#162B1E] text-[#B8FF01] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setUiLanguage('fr')}
              className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                uiLanguage === 'fr'
                  ? 'bg-[#162B1E] text-[#B8FF01] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              FR
            </button>
          </div>

          {isAuthenticated ? (
            <button
              onClick={() => openAuthModal('profile')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B1A11] border border-[#234430] hover:border-[#B8FF01]/50 text-xs font-medium text-white transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#B8FF01]" />
              <span className="max-w-[96px] truncate">{user.username}</span>
              {!pureTacticalMode && (
                <span className="hidden sm:inline font-mono text-[#B8FF01] font-semibold tabular-nums">
                  {user.fanScore}
                </span>
              )}
            </button>
          ) : (
            <>
              <button
                onClick={() => openAuthModal('signin')}
                className="text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer px-2 py-1.5"
              >
                {isFr ? 'Connexion' : 'Sign in'}
              </button>
              <button
                onClick={() => openAuthModal('signup')}
                className="px-3.5 sm:px-4 py-2 rounded-lg bg-[#B8FF01] hover:bg-[#c7ff33] text-[#050D08] font-semibold text-xs sm:text-sm transition-all cursor-pointer shadow-sm"
              >
                {isFr ? 'Commencer' : 'Get started'}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
