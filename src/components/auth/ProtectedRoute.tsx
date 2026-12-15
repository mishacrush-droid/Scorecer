import React from 'react';
import {
  ArrowRight,
  Bot,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';
import { ActiveTab } from '../../types/scorecer';

interface ProtectedRouteProps {
  routeTab: ActiveTab;
  children: React.ReactNode;
}

const ROUTE_COPY: Record<
  string,
  {
    badgeEn: string;
    badgeFr: string;
    titleEn: string;
    titleFr: string;
    descEn: string;
    descFr: string;
    perksEn: string[];
    perksFr: string[];
  }
> = {
  'ai-hub': {
    badgeEn: 'PROTECTED ROUTE · AI STUDIO',
    badgeFr: 'ACCÈS PROTÉGÉ · STUDIO IA',
    titleEn: 'Sign in to unlock your personal AI Match Studio',
    titleFr: 'Connectez-vous pour accéder à votre Studio IA',
    descEn:
      'Your conversational Match Assistant history, preferred audio commentator persona, and personalized highlight reels sync across devices with Supabase Auth.',
    descFr:
      'Votre historique avec l’Assistant Match IA, votre voix de commentateur favorite et vos temps forts personnalisés sont synchronisés via Supabase Auth.',
    perksEn: [
      'Grounded RAG tactical answers tailored to your favorite clubs',
      'Multi-persona audio commentary saved to your supporter profile',
      'Smart-crop vertical highlight reels synced across devices',
    ],
    perksFr: [
      'Réponses tactiques IA personnalisées selon vos clubs favoris',
      'Commentaires audio multi-personas sauvegardés sur votre profil',
      'Temps forts vidéo verticaux synchronisés sur tous vos écrans',
    ],
  },
  'social-squads': {
    badgeEn: 'PROTECTED ROUTE · PRIVATE SQUADS',
    badgeFr: 'ACCÈS PROTÉGÉ · SQUADS PRIVÉS',
    titleEn: 'Sign in to join Squad Rooms & FanScore Pick’Em',
    titleFr: 'Connectez-vous pour rejoindre vos Squads & Défis FanScore',
    descEn:
      'Squad chat threads, shared live xG widgets, and FanScore tactical skill challenges require a verified supporter session protected by Row Level Security.',
    descFr:
      'Les salons Squad privés, le partage de widgets xG en direct et les défis tactiques FanScore nécessitent un compte supporter authentifié.',
    perksEn: [
      'Private Squad rooms with Match Day, Banter & Pinned Widget channels',
      'Drop live-updating xG & player rating widgets into group threads',
      'Compete in free-to-play FanScore Pick’Em challenges (+1,700 starter PTS)',
    ],
    perksFr: [
      'Salons Squad privés avec canaux Jour de Match, Chambre & Widgets épinglés',
      'Partage de widgets xG et notes de joueurs mis à jour en direct',
      'Défis tactiques gratuits FanScore Pick’Em (+1 700 PTS de bienvenue)',
    ],
  },
  'o2o-local': {
    badgeEn: 'PROTECTED ROUTE · WATCH PARTIES',
    badgeFr: 'ACCÈS PROTÉGÉ · SOIRÉES MATCH',
    titleEn: 'Sign in to RSVP to Watch Parties & Pickup Games',
    titleFr: 'Connectez-vous pour réserver vos Soirées Match & Foot à 7',
    descEn:
      'Unlock verified supporter pub RSVPs, QR check-in passes, and Certified Host applications tied securely to your Scorecer account.',
    descFr:
      'Réservez votre place dans les pubs partenaires, obtenez votre pass QR de check-in et postulez comme Hôte Certifié avec votre compte Scorecer.',
    perksEn: [
      '1-click RSVP & QR check-in passes at verified supporter pubs',
      'Join local 5v5 & 7v7 floodlit pickup football sessions',
      'Apply as a Certified Watch Party Host for your club community',
    ],
    perksFr: [
      'Réservation en 1 clic & pass QR dans les bars de supporters partenaires',
      'Inscriptions aux matchs locaux de foot à 5 et foot à 7',
      'Candidature Hôte Certifié pour rassembler la communauté de votre club',
    ],
  },
};

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  routeTab,
  children,
}) => {
  const {
    isAuthLoading,
    isAuthenticated,
    uiLanguage,
    openAuthModal,
    setPendingProtectedTab,
    setActiveTab,
  } = useScorecer();

  const isFr = uiLanguage === 'fr';

  // 1. Prevent unauthorized flash while Supabase Auth restores JWT session on boot / OAuth redirect
  if (isAuthLoading) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center gap-4 bg-[#050D08] px-6">
        <div className="h-10 w-10 rounded-full border-2 border-[#1E3B29] border-t-[#B8FF01] animate-spin" />
        <p className="font-mono text-xs uppercase tracking-widest text-[#B8FF01]">
          {isFr
            ? 'Vérification de la session Supabase Auth...'
            : 'Verifying Supabase Auth Session...'}
        </p>
      </div>
    );
  }

  // 2. Render protected view when authenticated
  if (isAuthenticated) {
    return <>{children}</>;
  }

  // 3. Intercept unauthenticated access with a clean stadium Auth Gate
  const copy = ROUTE_COPY[routeTab] || ROUTE_COPY['social-squads'];

  const RouteIcon =
    routeTab === 'ai-hub'
      ? Bot
      : routeTab === 'o2o-local'
      ? MapPin
      : Users;

  const handleAuthAction = (mode: 'signin' | 'signup') => {
    setPendingProtectedTab(routeTab);
    openAuthModal(mode);
  };

  return (
    <section className="min-h-[76vh] bg-[#050D08] flex items-center justify-center px-6 py-16 border-b border-[#162B1E]">
      <div className="max-w-2xl w-full rounded-2xl bg-[#08140C] border border-[#1E3B29] overflow-hidden shadow-2xl">
        {/* Top Stadium Banner */}
        <div className="relative h-36 overflow-hidden border-b border-[#162B1E]">
          <img
            src="/images/hero-goalnet.jpg"
            alt="Protected Scorecer route"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08140C] via-[#08140C]/60 to-transparent" />
          <div className="absolute inset-0 px-8 py-5 flex items-end justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050D08]/90 border border-[#B8FF01]/40 text-[#B8FF01] font-mono text-[11px] font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>{isFr ? copy.badgeFr : copy.badgeEn}</span>
            </div>
            <div className="h-11 w-11 rounded-xl bg-[#B8FF01]/15 border border-[#B8FF01]/40 flex items-center justify-center text-[#B8FF01]">
              <RouteIcon className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          <div className="space-y-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {isFr ? copy.titleFr : copy.titleEn}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {isFr ? copy.descFr : copy.descEn}
            </p>
          </div>

          <div className="rounded-xl bg-[#050D08] border border-[#162B1E] p-5 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#B8FF01] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isFr
                  ? 'Ce que vous débloquez gratuitement'
                  : 'What you unlock with your free account'}
              </span>
            </div>
            <ul className="space-y-2.5">
              {(isFr ? copy.perksFr : copy.perksEn).map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B8FF01] shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => handleAuthAction('signin')}
              className="px-6 py-3 rounded-xl bg-[#B8FF01] hover:bg-[#c8ff38] text-[#050D08] font-bold text-sm transition-all cursor-pointer shadow-lg shadow-[#B8FF01]/15"
            >
              {isFr ? 'Se connecter' : 'Sign in to continue'}
            </button>
            <button
              onClick={() => handleAuthAction('signup')}
              className="px-6 py-3 rounded-xl bg-[#0B1C11] hover:bg-[#122B1B] text-white border border-[#244731] font-semibold text-sm transition-all cursor-pointer"
            >
              {isFr ? 'Créer un compte gratuit' : 'Create free account'}
            </button>
          </div>

          <div className="pt-4 border-t border-[#162B1E] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#00F59B]" />
              {isFr
                ? 'Protégé par Supabase Auth & Postgres Row Level Security'
                : 'Secured by Supabase Auth & Postgres Row Level Security'}
            </span>
            <button
              onClick={() => setActiveTab('match-center')}
              className="inline-flex items-center gap-1.5 text-[#B8FF01] hover:underline font-medium cursor-pointer self-start sm:self-auto"
            >
              <span>
                {isFr
                  ? 'Voir les matchs publics en direct'
                  : 'Browse public Live Matches'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
