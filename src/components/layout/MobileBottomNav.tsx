import React from 'react';
import {
  Activity,
  Home,
  Lock,
  MapPin,
  Newspaper,
  Sparkles,
  Users,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';
import { ActiveTab } from '../../types/scorecer';
import { isProtectedTab } from '../../services/authService';

export const MobileBottomNav: React.FC = () => {
  const { activeTab, setActiveTab, uiLanguage, isAuthenticated } = useScorecer();
  const isFr = uiLanguage === 'fr';

  const items: {
    id: ActiveTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'vision', label: isFr ? 'Accueil' : 'Home', Icon: Home },
    { id: 'match-center', label: isFr ? 'Matchs' : 'Live', Icon: Activity },
    { id: 'ai-hub', label: 'AI', Icon: Sparkles },
    { id: 'social-squads', label: 'Squads', Icon: Users },
    { id: 'o2o-local', label: isFr ? 'Soirées' : 'Parties', Icon: MapPin },
    { id: 'discover', label: isFr ? 'Actus' : 'News', Icon: Newspaper },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050D08]/95 backdrop-blur-xl border-t border-[#162B1E] px-1.5 py-1.5"
    >
      <div className="grid grid-cols-6 gap-1">
        {items.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          const locked = !isAuthenticated && isProtectedTab(id);
          return (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#B8FF01]/15 text-[#B8FF01]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {locked && (
                  <Lock className="w-2.5 h-2.5 text-slate-400 absolute -top-1 -right-2" />
                )}
              </div>
              <span className="text-[10px] font-medium truncate max-w-full px-0.5">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
