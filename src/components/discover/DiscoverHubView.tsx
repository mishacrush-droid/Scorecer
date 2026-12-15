import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  MessageSquare,
  RefreshCw,
  Radio,
  Sparkles,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';

const STORY_IMAGES = [
  '/images/highlight-goal.jpg',
  '/images/tactical-pitch.jpg',
  '/images/wet-turf.jpg',
];

const FRENCH_TRANSLATIONS: Record<
  string,
  {
    category: string;
    headline: string;
    aiSummary: string;
  }
> = {
  'clust-1': {
    category: 'Mercato Vérifié',
    headline:
      'Cadre de départ estival de Florian Wirtz & analyse de son profil tactique',
    aiSummary:
      'Scorecer a condensé 7 articles de presse distincts en 1 seul fil vérifié : le Bayer Leverkusen et les clubs intéressés ont entamé des discussions autour de 130 M€, sans clause active avant fin mai. Les rumeurs répétitives ont été filtrées.',
  },
  'clust-2': {
    category: 'Décryptage Tactique',
    headline:
      'Pourquoi les latéraux inversés laissent place aux défenseurs centraux hybrides',
    aiSummary:
      'Dans les 5 grands championnats européens, on observe une hausse de 31 % des relances en 3-2-5 formées par une sentinelle qui décroche entre les centraux plutôt que par un latéral rentrant.',
  },
  'clust-3': {
    category: 'Diffusion Directe',
    headline:
      'La Serie A et les ligues partenaires développent les matchs à la carte sans abonnement lourd',
    aiSummary:
      'Les détenteurs de droits permettent désormais aux supporters de débloquer un match à l’unité en un clic, avec commentaires IA multilingues directement intégrés.',
  },
};

export const DiscoverHubView: React.FC = () => {
  const {
    uiLanguage,
    discoverClusters,
    isLoadingNews,
    refreshFootballNews,
    investorDemoMode,
    user,
    sendSquadMessage,
    setActiveTab,
    openAuthModal,
  } = useScorecer();

  const isFr = uiLanguage === 'fr';
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedTier, setSelectedTier] = useState<string>('ALL');
  const [onlyMyClubs, setOnlyMyClubs] = useState<boolean>(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = [
    { id: 'ALL', en: 'All Stories', fr: 'Toutes les actualités' },
    { id: 'Transfer Intelligence', en: 'Transfers & News', fr: 'Mercato & Infos' },
    { id: 'Tactical Breakdown', en: 'Match Reports & Tactics', fr: 'Matchs & Tactique' },
    { id: 'Club D2C', en: 'European Football', fr: 'Football Européen' },
  ];

  const filteredClusters = discoverClusters.filter((c) => {
    if (selectedCategory !== 'ALL' && c.category !== selectedCategory) {
      return false;
    }
    if (selectedTier !== 'ALL' && c.reliabilityTier !== selectedTier) {
      return false;
    }
    if (onlyMyClubs) {
      return c.clubsInvolved.some((club) =>
        user.favoriteClubs.some((fav) =>
          club.toLowerCase().includes(fav.toLowerCase())
        )
      );
    }
    return true;
  });

  const liveNewsCount = discoverClusters.filter((c) => Boolean(c.externalUrl)).length;

  const getTierBadgeStyle = (tier?: string) => {
    if (tier === 'Tier 1') {
      return 'bg-[#B8FF01]/15 text-[#B8FF01] border-[#B8FF01]/40';
    }
    if (tier === 'Tier 2') {
      return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40';
    }
    return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
  };

  return (
    <div className="bg-[#050D08] text-slate-100">
      {/* =====================================================================
          HERO BANNER — "Home stays clean. Discover holds the noise."
      ===================================================================== */}
      <section className="relative border-b border-[#162B1E] overflow-hidden py-14 lg:py-20 px-6">
        <img
          src="/images/tactical-pitch.jpg"
          alt="Tactical pitch view"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D08] via-[#050D08]/85 to-[#050D08]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050D08] via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00F59B]/15 border border-[#00F59B]/40 font-mono text-[11px] font-semibold text-[#00F59B]">
                <Radio className="w-3 h-3 animate-pulse" />
                {liveNewsCount > 0
                  ? isFr
                    ? `FLUX EN DIRECT · ${liveNewsCount} INFOS VÉRIFIÉES`
                    : `LIVE WIRE · ${liveNewsCount} REAL STORIES`
                  : isFr
                  ? 'FIL VÉRIFIÉ'
                  : 'VERIFIED WIRE'}
              </span>
              {investorDemoMode && (
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B8FF01]">
                  NLP DEDUPLICATION & SOURCE TIERS
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              {isFr
                ? 'Toute l’actualité du football européen, sans le bruit.'
                : 'Breaking football news, minus the rumor spam.'}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {isFr
                ? 'Suivez les dernières infos officielles, analyses de matchs et mouvements mercato à travers la Ligue des Champions, la Premier League, la Ligue 1 et la Liga, classés par niveau de fiabilité.'
                : 'Follow breaking stories, match reports, and transfer updates across the Champions League, Premier League, LaLiga, Serie A, Bundesliga, and Ligue 1 — tagged by source reliability.'}
            </p>
          </div>

          {/* Live Refresh & Filter by My Clubs Controls */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => void refreshFootballNews()}
              disabled={isLoadingNews}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#08140C]/90 hover:bg-[#0B1A11] text-slate-200 border border-[#1F3B2A] hover:border-[#B8FF01]/50 text-xs font-mono transition-all cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#B8FF01] ${
                  isLoadingNews ? 'animate-spin' : ''
                }`}
              />
              <span>
                {isLoadingNews
                  ? isFr
                    ? 'Actualisation...'
                    : 'Refreshing...'
                  : isFr
                  ? 'Actualiser en direct'
                  : 'Refresh Live News'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyMyClubs(!onlyMyClubs)}
              className={`px-4 py-2.5 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                onlyMyClubs
                  ? 'bg-[#B8FF01] text-[#050D08] border-[#B8FF01] font-semibold'
                  : 'bg-[#08140C]/90 text-slate-200 border-[#1F3B2A] hover:border-[#B8FF01]/50'
              }`}
            >
              {isFr ? '★ Mes clubs suivis' : '★ My Followed Clubs'}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CATEGORY FILTER & LIVE / VERIFIED STORY CARDS
      ===================================================================== */}
      <section className="py-12 lg:py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Category & Source Reliability Tier Tabs */}
          <div className="flex flex-col gap-4 border-b border-[#162B1E] pb-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#B8FF01] text-[#050D08] font-semibold'
                          : 'bg-[#08140C] text-slate-300 border border-[#162B1E] hover:text-white'
                      }`}
                    >
                      {isFr ? cat.fr : cat.en}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {isFr
                  ? `${filteredClusters.length} actualités vérifiées affichées`
                  : `${filteredClusters.length} verified football stories`}
              </span>
            </div>

            {/* Source Reliability Tier Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mr-1">
                {isFr ? 'Fiabilité :' : 'Source Tier:'}
              </span>
              {[
                { id: 'ALL', label: isFr ? 'Toutes les sources' : 'All Sources' },
                {
                  id: 'Tier 1',
                  label: isFr ? 'Tier 1 · Officiel & Médias Majeurs' : 'Tier 1 · Official & Major Media',
                },
                {
                  id: 'Tier 2',
                  label: isFr ? 'Tier 2 · Journalistes Accrédités' : 'Tier 2 · Beat Reporters',
                },
                ...(investorDemoMode
                  ? [
                      {
                        id: 'Tier 3',
                        label: 'Tier 3 · Speculative Aggregator',
                      },
                    ]
                  : []),
              ].map((t) => {
                const active = selectedTier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTier(t.id)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#0B1A11] text-[#B8FF01] border-[#B8FF01] font-semibold'
                        : 'bg-[#08140C] text-slate-300 border-[#162B1E] hover:border-[#244430]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty Filter State */}
          {filteredClusters.length === 0 && (
            <div className="rounded-2xl bg-[#08140C] border border-[#162B1E] p-8 text-center space-y-3">
              <p className="text-sm text-slate-300">
                {isFr
                  ? 'Aucune actualité ne correspond à ces filtres pour le moment.'
                  : 'No stories match your current filters right now.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSelectedTier('ALL');
                  setOnlyMyClubs(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#B8FF01] text-[#050D08] text-xs font-semibold cursor-pointer"
              >
                {isFr ? 'Réinitialiser les filtres' : 'Reset Filters'}
              </button>
            </div>
          )}

          {/* Story List */}
          <div className="space-y-8">
            {filteredClusters.map((cluster, idx) => {
              const frData = FRENCH_TRANSLATIONS[cluster.id];
              const headline = isFr && frData ? frData.headline : cluster.headline;
              const summary = isFr && frData ? frData.aiSummary : cluster.aiSummary;
              const catLabel = isFr && frData ? frData.category : cluster.category;
              const fallbackImg = STORY_IMAGES[idx % STORY_IMAGES.length];
              const imgUrl = cluster.imageUrl || fallbackImg;
              const isExpanded = expandedId === cluster.id;
              const tierLabel =
                cluster.reliabilityLabel ||
                (cluster.reliabilityTier === 'Tier 1'
                  ? isFr
                    ? 'Tier 1 · Source Officielle'
                    : 'Tier 1 · Verified Desk'
                  : cluster.reliabilityTier === 'Tier 2'
                  ? isFr
                    ? 'Tier 2 · Journaliste Accrédité'
                    : 'Tier 2 · Beat Reporter'
                  : 'Tier 3 · Aggregator');

              return (
                <article
                  key={cluster.id}
                  className="rounded-2xl bg-[#08140C] border border-[#162B1E] hover:border-[#244430] transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  {/* Left Visual Column (5 cols) */}
                  <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[270px] bg-black overflow-hidden">
                    <img
                      src={imgUrl}
                      alt={headline}
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src !== fallbackImg) {
                          target.src = fallbackImg;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050D08] via-transparent to-[#050D08]/50" />

                    <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#050D08]/85 backdrop-blur-md border border-[#1F3B2A] font-mono text-[11px] text-[#B8FF01]">
                        {catLabel}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-md backdrop-blur-md border font-mono text-[10px] font-semibold ${getTierBadgeStyle(
                          cluster.reliabilityTier
                        )}`}
                      >
                        {tierLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                      {(investorDemoMode || cluster.mergedArticlesCount > 1) ? (
                        <span className="inline-flex items-center gap-1.5 text-slate-200 bg-[#050D08]/85 px-2.5 py-1 rounded border border-[#1F3B2A] tabular-nums">
                          <Layers className="w-3.5 h-3.5 text-[#B8FF01]" />
                          {cluster.mergedArticlesCount}{' '}
                          {isFr ? 'sources recoupées' : 'sources cross-checked'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-slate-200 bg-[#050D08]/85 px-2.5 py-1 rounded border border-[#1F3B2A]">
                          {cluster.sources[0]?.publisher || 'ESPN Football Desk'}
                        </span>
                      )}
                      <span className="px-2.5 py-1 rounded bg-[#B8FF01] text-[#050D08] font-bold tabular-nums">
                        {cluster.reliabilityScore}%{' '}
                        {isFr ? 'Vérifié' : 'Verified'}
                      </span>
                    </div>
                  </div>

                  {/* Right Editorial Content Column (7 cols) */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {cluster.clubsInvolved.map((club) => (
                          <span
                            key={club}
                            className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#0B1A11] border border-[#1E3B28] text-slate-300"
                          >
                            {club}
                          </span>
                        ))}
                        <span className="text-xs font-mono text-slate-400 ml-auto tabular-nums">
                          {cluster.updatedAgo || cluster.verifiedAtTimestamp}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                        {headline}
                      </h2>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {summary}
                      </p>
                    </div>

                    {/* Expandable Source Breakdown, Full Article Link & Share to Squad */}
                    <div className="space-y-4 pt-3 border-t border-[#162B1E]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : cluster.id)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B8FF01] hover:underline cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {isFr
                              ? `Détail des sources (${cluster.sources.length})`
                              : `Source details (${cluster.sources.length})`}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {cluster.externalUrl && (
                            <a
                              href={cluster.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#050D08] hover:bg-[#0B1A11] border border-[#1F3B2A] hover:border-[#B8FF01]/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                            >
                              <span>
                                {isFr ? 'Lire l’article complet' : 'Read full report'}
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-[#B8FF01]" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              sendSquadMessage(
                                isFr
                                  ? `Que pensez-vous de cette info ? « ${headline} »`
                                  : `Thoughts on this story? "${headline}"`
                              );
                              setActiveTab('social-squads');
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1A11] hover:bg-[#132A1C] border border-[#1F3B2A] text-xs font-medium text-white cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-[#B8FF01]" />
                            <span>
                              {isFr ? 'Partager au Squad' : 'Discuss in Squad'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                          {cluster.sources.map((src, i) => (
                            <div
                              key={i}
                              className="p-3 rounded-lg bg-[#050D08] border border-[#162B1E] space-y-1"
                            >
                              <div className="flex items-center justify-between text-[11px] font-mono">
                                <span className="text-white font-semibold">
                                  {src.publisher}
                                </span>
                                <span className="text-[#B8FF01]">{src.tier}</span>
                              </div>
                              <p className="text-xs text-slate-400 leading-snug">
                                {src.angle}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Personalization CTA */}
          <div className="rounded-2xl bg-[#08140C] border border-[#162B1E] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B8FF01]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isFr ? 'FIL PERSONNALISÉ' : 'PERSONALIZED FEED'}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                {isFr
                  ? 'Personnalisez Découvrir selon vos clubs favoris'
                  : 'Tailor Discover around your favorite clubs'}
              </h3>
              <p className="text-sm text-slate-400">
                {isFr
                  ? 'Choisissez vos équipes et compétitions pour filtrer automatiquement votre fil.'
                  : 'Select your teams and leagues to filter breaking football stories automatically.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="px-5 py-2.5 rounded-lg bg-[#B8FF01] hover:bg-[#c8ff38] text-[#050D08] font-semibold text-sm cursor-pointer shrink-0"
            >
              {isFr ? 'Choisir mes clubs' : 'Select my clubs'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
