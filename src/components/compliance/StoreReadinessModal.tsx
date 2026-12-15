import React, { useState } from 'react';
import {
  CheckCircle2,
  Crown,
  FileCode2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';
import { MatchTelemetryStateSchema } from '../../stores/scorecerStores';

export const StoreReadinessModal: React.FC = () => {
  const {
    isStoreReadinessOpen,
    setIsStoreReadinessOpen,
    isPaywallOpen,
    setIsPaywallOpen,
    matchTelemetryState,
    user,
    uiLanguage,
    investorDemoMode,
    submitProWaitlist,
  } = useScorecer();

  const isFr = uiLanguage === 'fr';

  const [activeModalTab, setActiveModalTab] = useState<
    'waitlist' | 'checklist' | 'schema-test'
  >(isStoreReadinessOpen && investorDemoMode ? 'checklist' : 'waitlist');

  const [waitlistEmail, setWaitlistEmail] = useState<string>(user.email || '');
  const [waitlistMsg, setWaitlistMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [testSnakeCaseMode, setTestSnakeCaseMode] = useState(false);

  if (!isStoreReadinessOpen && !isPaywallOpen) return null;

  const closeAll = () => {
    setIsStoreReadinessOpen(false);
    setIsPaywallOpen(false);
    setWaitlistMsg(null);
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await submitProWaitlist(waitlistEmail);
      setWaitlistMsg(res.message);
    } finally {
      setIsSaving(false);
    }
  };

  const samplePayload = testSnakeCaseMode
    ? {
        ...matchTelemetryState,
        home_score: 2,
      }
    : matchTelemetryState;

  const validationResult = MatchTelemetryStateSchema.safeParse(samplePayload);

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-2xl rounded-2xl bg-[#050D08] border border-[#1E3B29] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 bg-[#08140C] border-b border-[#162B1E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#B8FF01]/15 border border-[#B8FF01]/40 flex items-center justify-center text-[#B8FF01]">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-white">
                {isFr
                  ? 'Scorecer Bêta Publique Gratuite & Liste d’Attente Pro'
                  : 'Scorecer Free Public Beta & Pro Early Waitlist'}
              </h2>
              <p className="text-xs text-slate-400">
                {isFr
                  ? 'Tous les résumés vidéo, l’IA de match et les Squads sont 100% gratuits pendant la bêta.'
                  : 'All match clips, Live AI Assistant, and Squads are 100% unlocked during public beta.'}
              </p>
            </div>
          </div>
          <button
            onClick={closeAll}
            className="p-2 rounded-lg bg-[#050D08] hover:bg-[#112619] border border-[#162B1E] text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {investorDemoMode && (
          <div className="px-6 py-2.5 bg-[#07110B] border-b border-[#162B1E] flex flex-wrap gap-2">
            <button
              onClick={() => setActiveModalTab('waitlist')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                activeModalTab === 'waitlist'
                  ? 'bg-[#B8FF01] text-[#050D08]'
                  : 'bg-[#08140C] text-slate-300'
              }`}
            >
              Pro Waitlist (Live Supabase)
            </button>
            <button
              onClick={() => setActiveModalTab('checklist')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                activeModalTab === 'checklist'
                  ? 'bg-[#00F59B] text-[#050D08]'
                  : 'bg-[#08140C] text-slate-300'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Store Readiness Checklist
            </button>
            <button
              onClick={() => setActiveModalTab('schema-test')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                activeModalTab === 'schema-test'
                  ? 'bg-[#00D4FF] text-[#050D08]'
                  : 'bg-[#08140C] text-slate-300'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              ActivityKit Schema Validator
            </button>
          </div>
        )}

        <div className="p-6 overflow-y-auto space-y-5">
          {activeModalTab === 'waitlist' && (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-[#08140C] border border-[#1E3B29] space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B8FF01]/15 text-[#B8FF01] font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isFr
                      ? 'ACCÈS ANTICIPÉ 100% GRATUIT'
                      : '100% FREE EARLY-ACCESS BETA'}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  {isFr
                    ? 'Réservez votre statut Fondateur Scorecer Pro'
                    : 'Reserve your Founding Member spot for Scorecer Pro'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {isFr
                    ? 'Profitez gratuitement de toutes les fonctionnalités aujourd’hui. Inscrivez votre e-mail pour recevoir un accès prioritaire et -50% à vie lors du lancement de Scorecer Pro (voix neurales illimitées, archives tactiques complètes et co-animateur vocal Squad).'
                    : 'Enjoy every live feature free today with zero paywalls. Join the waitlist below to lock in Founding Supporter perks when Scorecer Pro launches (unlimited studio neural commentary, full historical tactical archives, and Squad AI voice co-hosts).'}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-200">
                  {[
                    isFr
                      ? 'Scores en direct & compositions 22 joueurs'
                      : 'Live scores & real 22-player lineups',
                    isFr
                      ? 'Extraits vidéo & Assistant Match IA gratuits'
                      : 'Free match video clips & live AI Assistant',
                    isFr
                      ? 'Squads privés & liens d’invitation temps réel'
                      : 'Private Realtime Squads & invite links',
                    isFr
                      ? 'Carte interactive des pubs & Soirées Match'
                      : 'Interactive Watch Parties pub map',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B8FF01] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {waitlistMsg ? (
                <div className="p-4 rounded-xl bg-[#B8FF01]/15 border border-[#B8FF01]/50 text-xs sm:text-sm text-[#B8FF01] font-medium">
                  {waitlistMsg}
                </div>
              ) : (
                <form
                  onSubmit={handleWaitlistSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder={
                      isFr
                        ? 'Saisissez votre adresse e-mail...'
                        : 'Enter your email address...'
                    }
                    className="flex-1 px-4 py-3 rounded-xl bg-[#08140C] border border-[#1E3B29] focus:border-[#B8FF01] text-sm text-white outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-3 rounded-xl bg-[#B8FF01] hover:bg-[#c8ff38] disabled:opacity-60 text-[#050D08] font-bold text-sm cursor-pointer"
                  >
                    {isSaving
                      ? isFr
                        ? 'Inscription...'
                        : 'Joining...'
                      : isFr
                      ? 'Rejoindre la liste Pro'
                      : 'Join Pro Waitlist'}
                  </button>
                </form>
              )}
            </div>
          )}

          {activeModalTab === 'checklist' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                'iOS 18 ActivityKit camelCase ContentState & APNs .p8 rotation',
                'Android 16 Ongoing Notification & Play Billing 3-day webhook ack',
                'GDPR explicit opt-in & Supabase Postgres 17 Row Level Security',
                'Apple Guideline 5.3.2 100% free-to-play non-monetary FanScore',
              ].map((gate) => (
                <div
                  key={gate}
                  className="p-3.5 rounded-xl bg-[#08140C] border border-[#162B1E] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00F59B] shrink-0 mt-0.5" />
                  <span className="text-slate-200">{gate}</span>
                </div>
              ))}
            </div>
          )}

          {activeModalTab === 'schema-test' && (
            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span
                  className={
                    validationResult.success
                      ? 'text-[#00F59B] font-bold'
                      : 'text-rose-400 font-bold'
                  }
                >
                  {validationResult.success
                    ? '✓ ActivityKit camelCase Valid'
                    : `✕ Rejected snake_case: ${validationResult.snakeCaseViolations.join(', ')}`}
                </span>
                <button
                  onClick={() => setTestSnakeCaseMode(!testSnakeCaseMode)}
                  className="px-3 py-1 rounded bg-[#08140C] border border-[#1E3B29] text-slate-200 cursor-pointer"
                >
                  {testSnakeCaseMode ? 'Restore camelCase' : 'Test snake_case Reject'}
                </button>
              </div>
              <pre className="p-3 rounded-xl bg-black/60 border border-[#162B1E] overflow-x-auto max-h-56 text-[11px] text-slate-300">
                {JSON.stringify(samplePayload, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
