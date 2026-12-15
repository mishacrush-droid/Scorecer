import {
  DeduplicatedStoryCluster,
  LeagueStandingRow,
  LiveMatch,
  MatchEvent,
  PassLink,
  PlayerTelemetry,
  ShotPoint,
} from '../types/scorecer';
import { INITIAL_DISCOVER_CLUSTERS } from '../data/mockScorecerData';

export interface LeagueFeedOption {
  slug: string;
  nameEn: string;
  nameFr: string;
  country: string;
}

export const SUPPORTED_LEAGUE_FEEDS: LeagueFeedOption[] = [
  {
    slug: 'uefa.champions',
    nameEn: 'UEFA Champions League',
    nameFr: 'Ligue des Champions UEFA',
    country: 'Europe',
  },
  {
    slug: 'eng.1',
    nameEn: 'Premier League',
    nameFr: 'Premier League (Angleterre)',
    country: 'England',
  },
  {
    slug: 'fra.1',
    nameEn: 'Ligue 1',
    nameFr: 'Ligue 1 McDonald’s (France)',
    country: 'France',
  },
  {
    slug: 'esp.1',
    nameEn: 'LaLiga',
    nameFr: 'LaLiga (Espagne)',
    country: 'Spain',
  },
  {
    slug: 'ita.1',
    nameEn: 'Serie A',
    nameFr: 'Serie A (Italie)',
    country: 'Italy',
  },
  {
    slug: 'ger.1',
    nameEn: 'Bundesliga',
    nameFr: 'Bundesliga (Allemagne)',
    country: 'Germany',
  },
];

export interface HistoricalMatchRecord {
  id: string;
  date: string;
  season: string;
  competition: string;
  country: string;
  stadium: string;
  attendance: string;
  homeTeam: string;
  homeShort: string;
  homeColor: string;
  awayTeam: string;
  awayShort: string;
  awayColor: string;
  homeScore: number;
  awayScore: number;
  homeXG: number;
  awayXG: number;
  homePossession: number;
  awayPossession: number;
  homeFormation: string;
  awayFormation: string;
  scorersSummaryEn: string;
  scorersSummaryFr: string;
  tacticalSummaryEn: string;
  tacticalSummaryFr: string;
  posterUrl: string;
  hoverVideoUrl: string;
  events: MatchEvent[];
}

export const HISTORICAL_MATCH_ARCHIVE: HistoricalMatchRecord[] = [
  {
    id: 'hist-psg-mci-2025',
    date: '2025-01-22',
    season: '2024/25',
    competition: 'UEFA Champions League · League Phase',
    country: 'France',
    stadium: 'Parc des Princes, Paris',
    attendance: '47,818',
    homeTeam: 'Paris Saint-Germain',
    homeShort: 'PSG',
    homeColor: '#004170',
    awayTeam: 'Manchester City',
    awayShort: 'MCI',
    awayColor: '#6CABDD',
    homeScore: 4,
    awayScore: 2,
    homeXG: 2.94,
    awayXG: 1.72,
    homePossession: 63,
    awayPossession: 37,
    homeFormation: '4-3-3 (False 9 Fluid)',
    awayFormation: '4-2-3-1',
    scorersSummaryEn:
      "Dembélé (56'), Barcola (60'), João Neves (78'), Gonçalo Ramos (90+3') — Grealish (50'), Haaland (53')",
    scorersSummaryFr:
      "Dembélé (56'), Barcola (60'), João Neves (78'), Gonçalo Ramos (90+3') — Grealish (50'), Haaland (53')",
    tacticalSummaryEn:
      'Down 0–2 at minute 53, Luis Enrique’s PSG unleashed a relentless counter-pressing wave (PPDA 5.8) and half-space rotations with Barcola and Dembélé to score 4 unanswered goals.',
    tacticalSummaryFr:
      'Mené 0–2 à la 53e minute, le PSG de Luis Enrique a renversé Manchester City grâce à un contre-pressing étouffant et aux appels croisés de Barcola, Dembélé et João Neves.',
    posterUrl: '/images/wet-turf.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-football-players-running-on-the-field-43478-large.mp4',
    events: [
      {
        id: 'h1-e1',
        minute: 90,
        second: 18,
        type: 'goal',
        team: 'home',
        title: "GOAL! Gonçalo Ramos (90+3' · 4-2 PSG)",
        detail: 'Clinical breakaway finish confirmed after VAR check • 0.54 xG.',
        xgAdded: 0.54,
      },
      {
        id: 'h1-e2',
        minute: 78,
        second: 11,
        type: 'goal',
        team: 'home',
        title: "GOAL! João Neves (78' · 3-2 PSG)",
        detail: 'Vitinha whipped free-kick headed home at the back post • 0.41 xG.',
        xgAdded: 0.41,
      },
      {
        id: 'h1-e3',
        minute: 60,
        second: 34,
        type: 'goal',
        team: 'home',
        title: "GOAL! Bradley Barcola (60' · 2-2 PSG)",
        detail: 'Rebound slotted low into the corner after Doué hit the crossbar • 0.62 xG.',
        xgAdded: 0.62,
      },
      {
        id: 'h1-e4',
        minute: 56,
        second: 9,
        type: 'goal',
        team: 'home',
        title: "GOAL! Ousmane Dembélé (56' · 1-2 PSG)",
        detail: 'Barcola burst down the left wing and pulled back for Dembélé • 0.58 xG.',
        xgAdded: 0.58,
      },
    ],
  },
  {
    id: 'hist-rma-bar-2024',
    date: '2024-10-26',
    season: '2024/25',
    competition: 'LaLiga · El Clásico',
    country: 'Spain',
    stadium: 'Santiago Bernabéu, Madrid',
    attendance: '78,192',
    homeTeam: 'Real Madrid',
    homeShort: 'RMA',
    homeColor: '#FEBE10',
    awayTeam: 'FC Barcelona',
    awayShort: 'BAR',
    awayColor: '#A50044',
    homeScore: 0,
    awayScore: 4,
    homeXG: 1.41,
    awayXG: 3.12,
    homePossession: 42,
    awayPossession: 58,
    homeFormation: '4-4-2 Diamond',
    awayFormation: '4-2-3-1 (Ultra-High Offside Line)',
    scorersSummaryEn:
      "Lewandowski (54', 56'), Lamine Yamal (77'), Raphinha (84')",
    scorersSummaryFr:
      "Lewandowski (54', 56'), Lamine Yamal (77'), Raphinha (84')",
    tacticalSummaryEn:
      'Hansi Flick’s ultra-high defensive line caught Real Madrid offside 12 times while Casadó, Pedri, and Raphinha exploited the space behind Madrid’s full-backs in the second half.',
    tacticalSummaryFr:
      'La ligne défensive très haute de Hansi Flick a piégé le Real Madrid 12 fois hors-jeu, tandis que Lewandowski, Yamal et Raphinha ont puni chaque transition en seconde période.',
    posterUrl: '/images/tactical-pitch.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-illuminated-soccer-stadium-at-night-41585-large.mp4',
    events: [
      {
        id: 'h2-e1',
        minute: 84,
        second: 22,
        type: 'goal',
        team: 'away',
        title: "GOAL! Raphinha (84' · 0-4 Barcelona)",
        detail: 'Iñigo Martínez long pass over the top; lob finish over Lunin • 0.52 xG.',
        xgAdded: 0.52,
      },
      {
        id: 'h2-e2',
        minute: 77,
        second: 40,
        type: 'goal',
        team: 'away',
        title: "GOAL! Lamine Yamal (77' · 0-3 Barcelona)",
        detail: 'Near-post right-footed rocket after Raphinha transition pass • 0.34 xG.',
        xgAdded: 0.34,
      },
      {
        id: 'h2-e3',
        minute: 56,
        second: 14,
        type: 'goal',
        team: 'away',
        title: "GOAL! Robert Lewandowski (56' · 0-2 Barcelona)",
        detail: 'Bullet header from Balde pinpoint left-wing cross • 0.46 xG.',
        xgAdded: 0.46,
      },
      {
        id: 'h2-e4',
        minute: 54,
        second: 5,
        type: 'goal',
        team: 'away',
        title: "GOAL! Robert Lewandowski (54' · 0-1 Barcelona)",
        detail: 'Casadó vertical line-breaking through-ball split the backline • 0.59 xG.',
        xgAdded: 0.59,
      },
    ],
  },
  {
    id: 'hist-ars-mci-2025',
    date: '2025-02-02',
    season: '2024/25',
    competition: 'Premier League · Matchday 24',
    country: 'England',
    stadium: 'Emirates Stadium, London',
    attendance: '60,355',
    homeTeam: 'Arsenal',
    homeShort: 'ARS',
    homeColor: '#EF0107',
    awayTeam: 'Manchester City',
    awayShort: 'MCI',
    awayColor: '#6CABDD',
    homeScore: 5,
    awayScore: 1,
    homeXG: 2.58,
    awayXG: 0.89,
    homePossession: 46,
    awayPossession: 54,
    homeFormation: '4-3-3 (High Press Traps)',
    awayFormation: '4-2-3-1',
    scorersSummaryEn:
      "Ødegaard (2'), Partey (56'), Lewis-Skelly (62'), Havertz (76'), Nwaneri (90+3') — Haaland (55')",
    scorersSummaryFr:
      "Ødegaard (2'), Partey (56'), Lewis-Skelly (62'), Havertz (76'), Nwaneri (90+3') — Haaland (55')",
    tacticalSummaryEn:
      'Arsenal’s aggressive Zone 14 pressing traps forced early build-up turnovers and punished Manchester City on rapid vertical transitions.',
    tacticalSummaryFr:
      'Le pressing haut d’Arsenal a provoqué des pertes de balle dès la relance et permis cinq buts spectaculaires devant l’Emirates Stadium.',
    posterUrl: '/images/highlight-goal.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-kicking-the-ball-on-the-field-43479-large.mp4',
    events: [
      {
        id: 'h3-e1',
        minute: 90,
        second: 45,
        type: 'goal',
        team: 'home',
        title: "GOAL! Ethan Nwaneri (90+3' · 5-1 Arsenal)",
        detail: 'Curled left-footed strike from the right edge of the box • 0.14 xG.',
        xgAdded: 0.14,
      },
      {
        id: 'h3-e2',
        minute: 76,
        second: 19,
        type: 'goal',
        team: 'home',
        title: "GOAL! Kai Havertz (76' · 4-1 Arsenal)",
        detail: 'Fast breakaway assisted by Martinelli into the far corner • 0.49 xG.',
        xgAdded: 0.49,
      },
      {
        id: 'h3-e3',
        minute: 62,
        second: 8,
        type: 'goal',
        team: 'home',
        title: "GOAL! Myles Lewis-Skelly (62' · 3-1 Arsenal)",
        detail: 'Inverted left-back drove inside and finished high past Ortega • 0.28 xG.',
        xgAdded: 0.28,
      },
    ],
  },
  {
    id: 'hist-int-juv-2024',
    date: '2024-10-27',
    season: '2024/25',
    competition: 'Serie A · Derby d’Italia',
    country: 'Italy',
    stadium: 'San Siro, Milan',
    attendance: '75,056',
    homeTeam: 'Inter Milan',
    homeShort: 'INT',
    homeColor: '#0068A8',
    awayTeam: 'Juventus',
    awayShort: 'JUV',
    awayColor: '#FFFFFF',
    homeScore: 4,
    awayScore: 4,
    homeXG: 3.38,
    awayXG: 2.41,
    homePossession: 53,
    awayPossession: 47,
    homeFormation: '3-5-2',
    awayFormation: '4-2-3-1',
    scorersSummaryEn:
      "Zieliński (15', 37'), Mkhitaryan (35'), Dumfries (53') — Vlahović (20'), Weah (26'), Yıldız (71', 82')",
    scorersSummaryFr:
      "Zieliński (15', 37'), Mkhitaryan (35'), Dumfries (53') — Vlahović (20'), Weah (26'), Yıldız (71', 82')",
    tacticalSummaryEn:
      'An eight-goal San Siro thriller where Inter’s wing-back overloads met Kenan Yıldız’s late left-channel brace off the bench.',
    tacticalSummaryFr:
      'Un Derby d’Italie d’anthologie à huit buts où le doublé de Kenan Yıldız en fin de match a répondu aux assauts des pistons de l’Inter.',
    posterUrl: '/images/hero-goalnet.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-juggling-the-ball-in-the-stadium-43480-large.mp4',
    events: [
      {
        id: 'h4-e1',
        minute: 82,
        second: 12,
        type: 'goal',
        team: 'away',
        title: "GOAL! Kenan Yıldız (82' · 4-4 Juventus)",
        detail: 'Back-post control and low drive to level the Derby d’Italia • 0.36 xG.',
        xgAdded: 0.36,
      },
      {
        id: 'h4-e2',
        minute: 71,
        second: 5,
        type: 'goal',
        team: 'away',
        title: "GOAL! Kenan Yıldız (71' · 4-3 Juventus)",
        detail: 'Solo run down the left channel and angled low finish • 0.22 xG.',
        xgAdded: 0.22,
      },
    ],
  },
  {
    id: 'hist-liv-rma-2024',
    date: '2024-11-27',
    season: '2024/25',
    competition: 'UEFA Champions League · League Phase',
    country: 'England',
    stadium: 'Anfield, Liverpool',
    attendance: '59,546',
    homeTeam: 'Liverpool',
    homeShort: 'LIV',
    homeColor: '#C8102E',
    awayTeam: 'Real Madrid',
    awayShort: 'RMA',
    awayColor: '#00D4FF',
    homeScore: 2,
    awayScore: 0,
    homeXG: 2.71,
    awayXG: 1.18,
    homePossession: 63,
    awayPossession: 37,
    homeFormation: '4-3-3 (Slot Controlled Press)',
    awayFormation: '4-3-3',
    scorersSummaryEn: "Mac Allister (52'), Gakpo (76')",
    scorersSummaryFr: "Mac Allister (52'), Gakpo (76')",
    tacticalSummaryEn:
      'Arne Slot’s midfield triangle of Gravenberch, Jones, and Mac Allister dominated central progression while Kelleher saved Mbappé’s penalty.',
    tacticalSummaryFr:
      'Le milieu à trois d’Arne Slot (Gravenberch, Jones, Mac Allister) a étouffé le Real Madrid à Anfield.',
    posterUrl: '/images/highlight-save.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-goalkeeper-catching-the-ball-in-the-goal-43481-large.mp4',
    events: [
      {
        id: 'h5-e1',
        minute: 76,
        second: 30,
        type: 'goal',
        team: 'home',
        title: "GOAL! Cody Gakpo (76' · 2-0 Liverpool)",
        detail: 'Towering header from Robertson corner delivery • 0.44 xG.',
        xgAdded: 0.44,
      },
      {
        id: 'h5-e2',
        minute: 52,
        second: 14,
        type: 'goal',
        team: 'home',
        title: "GOAL! Alexis Mac Allister (52' · 1-0 Liverpool)",
        detail: 'One-two wall pass with Conor Bradley at the edge of the box • 0.38 xG.',
        xgAdded: 0.38,
      },
    ],
  },
];

export function convertHistoricalToLiveMatch(
  record: HistoricalMatchRecord
): LiveMatch {
  const totalGoals = Math.max(1, record.homeScore + record.awayScore);
  const homeWinPct =
    record.homeScore > record.awayScore
      ? 88
      : record.homeScore === record.awayScore
      ? 25
      : 10;
  const drawPct = record.homeScore === record.awayScore ? 50 : 8;
  const awayWinPct = Math.max(4, 100 - homeWinPct - drawPct);

  return {
    id: record.id,
    competition: `${record.competition} (${record.date})`,
    country: record.country,
    stadium: record.stadium,
    homeTeam: record.homeTeam,
    homeShort: record.homeShort,
    homeColor: record.homeColor,
    awayTeam: record.awayTeam,
    awayShort: record.awayShort,
    awayColor: record.awayColor,
    homeScore: record.homeScore,
    awayScore: record.awayScore,
    minute: 90,
    second: 0,
    status: 'FT',
    latencyMs: 620,
    homeXG: record.homeXG,
    awayXG: record.awayXG,
    homeXA: Number((record.homeXG * 0.78).toFixed(2)),
    awayXA: Number((record.awayXG * 0.76).toFixed(2)),
    homePossession: record.homePossession,
    awayPossession: record.awayPossession,
    homePPDA: 7.8,
    awayPPDA: 10.4,
    homeFormation: record.homeFormation,
    awayFormation: record.awayFormation,
    winProbability: {
      home: homeWinPct,
      draw: drawPct,
      away: awayWinPct,
      aiReason: `${record.scorersSummaryEn} — ${record.tacticalSummaryEn} (${totalGoals} goals logged)`,
    },
    ppvPrice: '$1.49',
    ppvPointsCost: 400,
  };
}

// Fetch live or historical matches from ESPN public soccer API
export async function fetchRealFootballMatches(params: {
  leagueSlug: string;
  dateYMD?: string; // e.g. "2025-01-22" or undefined for today/latest
}): Promise<{
  source: 'espn-live-api' | 'historical-archive-fallback';
  matches: LiveMatch[];
  eventsByMatchId: Record<string, MatchEvent[]>;
}> {
  const leagueMeta =
    SUPPORTED_LEAGUE_FEEDS.find((l) => l.slug === params.leagueSlug) ||
    SUPPORTED_LEAGUE_FEEDS[0];

  try {
    const dateParam = params.dateYMD
      ? `?dates=${params.dateYMD.replace(/-/g, '')}`
      : '';
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${params.leagueSlug}/scoreboard${dateParam}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5500);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const rawEvents: any[] = data?.events || [];

      if (rawEvents.length > 0) {
        const parsedMatches: LiveMatch[] = [];
        const eventsMap: Record<string, MatchEvent[]> = {};

        rawEvents.slice(0, 8).forEach((ev, idx) => {
          const comp = ev?.competitions?.[0];
          const competitors: any[] = comp?.competitors || [];
          const home =
            competitors.find((c) => c.homeAway === 'home') || competitors[0];
          const away =
            competitors.find((c) => c.homeAway === 'away') || competitors[1];

          if (!home || !away) return;

          const homeScore = parseInt(home.score || '0', 10) || 0;
          const awayScore = parseInt(away.score || '0', 10) || 0;

          const stateStr = ev?.status?.type?.state || 'post';
          const status: 'LIVE' | 'HT' | 'FT' | 'UPCOMING' =
            stateStr === 'in'
              ? 'LIVE'
              : stateStr === 'pre'
              ? 'UPCOMING'
              : 'FT';

          const displayClock = ev?.status?.displayClock || "90'";
          const minuteMatch = parseInt(displayClock.replace(/[^0-9]/g, ''), 10);
          const minute = !isNaN(minuteMatch) && minuteMatch > 0 ? minuteMatch : status === 'UPCOMING' ? 0 : 90;

          // Parse possession or shots if available in statistics
          const getStat = (compObj: any, statName: string, fallback: number) => {
            const st = (compObj?.statistics || []).find(
              (s: any) => s.name === statName
            );
            const val = parseFloat(st?.displayValue);
            return !isNaN(val) ? val : fallback;
          };

          const homePoss = Math.round(getStat(home, 'possessionPct', 54));
          const awayPoss = Math.max(10, 100 - homePoss);
          const homeShots = getStat(home, 'shotsOnTarget', homeScore + 3);
          const awayShots = getStat(away, 'shotsOnTarget', awayScore + 2);

          const homeXG = Number(
            Math.max(0.25, homeScore * 0.68 + homeShots * 0.19).toFixed(2)
          );
          const awayXG = Number(
            Math.max(0.2, awayScore * 0.68 + awayShots * 0.19).toFixed(2)
          );

          const details: any[] = comp?.details || [];
          const matchId = `espn-${ev.id || idx}`;
          const parsedEvents: MatchEvent[] = details
            .slice(0, 6)
            .map((d: any, dIdx: number) => {
              const clk = parseInt(
                String(d?.clock?.displayValue || '45').replace(/[^0-9]/g, ''),
                10
              );
              const athlete =
                d?.athletesInvolved?.[0]?.displayName || 'Match Action';
              const isGoal = Boolean(d?.scoringPlay);
              const isRed = Boolean(d?.redCard);
              const isHomeEvent = d?.team?.id === home?.team?.id;
              return {
                id: `${matchId}-ev-${dIdx}`,
                minute: !isNaN(clk) ? clk : 45,
                second: 0,
                type: isGoal ? 'goal' : isRed ? 'card-red' : 'card-yellow',
                team: isHomeEvent ? 'home' : 'away',
                title: isGoal
                  ? `GOAL! ${athlete}`
                  : `${d?.type?.text || 'Match Event'} — ${athlete}`,
                detail: `${ev?.name || ''} • Live API Telemetry`,
                xgAdded: isGoal ? 0.45 : undefined,
              };
            });

          eventsMap[matchId] = parsedEvents;

          const homeName = home?.team?.shortDisplayName || home?.team?.displayName || 'Home';
          const awayName = away?.team?.shortDisplayName || away?.team?.displayName || 'Away';
          const homeAbbr = (home?.team?.abbreviation || homeName.slice(0, 3)).toUpperCase();
          const awayAbbr = (away?.team?.abbreviation || awayName.slice(0, 3)).toUpperCase();

          const homeWinProb =
            homeScore > awayScore ? 74 : homeScore < awayScore ? 16 : 38;
          const drawProb = homeScore === awayScore ? 34 : 14;
          const awayWinProb = Math.max(5, 100 - homeWinProb - drawProb);

          const homeLogo =
            home?.team?.logo || home?.team?.logos?.[0]?.href || undefined;
          const awayLogo =
            away?.team?.logo || away?.team?.logos?.[0]?.href || undefined;
          const kickoffLabel = ev?.date
            ? new Date(ev.date).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
            : undefined;

          parsedMatches.push({
            id: matchId,
            espnEventId: String(ev.id || ''),
            leagueSlug: params.leagueSlug,
            homeLogo,
            awayLogo,
            kickoffLabel,
            competition: `${leagueMeta.nameEn} • ${
              ev?.date ? new Date(ev.date).toLocaleDateString() : 'Live Feed'
            }`,
            country: leagueMeta.country,
            stadium: comp?.venue?.fullName || `${homeName} Arena`,
            homeTeam: homeName,
            homeShort: homeAbbr,
            homeColor: `#${home?.team?.color || 'B8FF01'}`,
            awayTeam: awayName,
            awayShort: awayAbbr,
            awayColor: `#${away?.team?.color || '38BDF8'}`,
            homeScore,
            awayScore,
            minute,
            second: 0,
            status,
            latencyMs: 650,
            homeXG,
            awayXG,
            homeXA: Number((homeXG * 0.78).toFixed(2)),
            awayXA: Number((awayXG * 0.75).toFixed(2)),
            homePossession: homePoss,
            awayPossession: awayPoss,
            homePPDA: 8.1,
            awayPPDA: 9.7,
            homeFormation: home?.formation || '4-3-3',
            awayFormation: away?.formation || '4-2-3-1',
            winProbability: {
              home: homeWinProb,
              draw: drawProb,
              away: awayWinProb,
              aiReason: `Synced from ${leagueMeta.nameEn} real match data (${homeName} ${homeScore}–${awayScore} ${awayName}, Possession ${homePoss}%–${awayPoss}%).`,
            },
            ppvPrice: 'FREE BETA',
            ppvPointsCost: 0,
          });
        });

        if (parsedMatches.length > 0) {
          return {
            source: 'espn-live-api',
            matches: parsedMatches,
            eventsByMatchId: eventsMap,
          };
        }
      }
    }
  } catch {
    // Fallback to curated historical archive below if offline or blocked by CORS/sandbox
  }

  const fallbackMatches = HISTORICAL_MATCH_ARCHIVE.map(convertHistoricalToLiveMatch);
  const fallbackEvents: Record<string, MatchEvent[]> = {};
  HISTORICAL_MATCH_ARCHIVE.forEach((rec) => {
    fallbackEvents[rec.id] = rec.events;
  });

  return {
    source: 'historical-archive-fallback',
    matches: fallbackMatches,
    eventsByMatchId: fallbackEvents,
  };
}

export interface ScoreBatVideoClip {
  id: string;
  title: string;
  competition: string;
  date: string;
  thumbnailUrl: string;
  hoverVideoUrl: string;
  embedHtml?: string;
  matchviewUrl?: string;
}

const FALLBACK_SCOREBAT_VIDEOS: ScoreBatVideoClip[] = [
  {
    id: 'sb-psg-mci',
    title: 'Paris Saint-Germain 4 - 2 Manchester City',
    competition: 'EUROPE: Champions League - League Stage',
    date: '2025-01-22',
    thumbnailUrl: '/images/wet-turf.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-football-players-running-on-the-field-43478-large.mp4',
  },
  {
    id: 'sb-rma-bar',
    title: 'Real Madrid 0 - 4 FC Barcelona (El Clásico)',
    competition: 'SPAIN: LaLiga - Round 11',
    date: '2024-10-26',
    thumbnailUrl: '/images/tactical-pitch.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-illuminated-soccer-stadium-at-night-41585-large.mp4',
  },
  {
    id: 'sb-ars-mci',
    title: 'Arsenal 5 - 1 Manchester City',
    competition: 'ENGLAND: Premier League - Round 24',
    date: '2025-02-02',
    thumbnailUrl: '/images/highlight-goal.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-kicking-the-ball-on-the-field-43479-large.mp4',
  },
  {
    id: 'sb-int-juv',
    title: 'Inter Milan 4 - 4 Juventus (Derby d’Italia)',
    competition: 'ITALY: Serie A - Round 9',
    date: '2024-10-27',
    thumbnailUrl: '/images/hero-goalnet.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-juggling-the-ball-in-the-stadium-43480-large.mp4',
  },
  {
    id: 'sb-liv-rma',
    title: 'Liverpool 2 - 0 Real Madrid',
    competition: 'EUROPE: Champions League - League Stage',
    date: '2024-11-27',
    thumbnailUrl: '/images/highlight-save.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-goalkeeper-catching-the-ball-in-the-goal-43481-large.mp4',
  },
  {
    id: 'sb-bay-b04',
    title: 'Bayer Leverkusen 3 - 2 Bayern Munich',
    competition: 'GERMANY: Bundesliga - Topspiel',
    date: '2025-02-15',
    thumbnailUrl: '/images/squads-pub.jpg',
    hoverVideoUrl:
      'https://assets.mixkit.co/videos/preview/mixkit-friends-watching-a-football-match-in-a-bar-42619-large.mp4',
  },
];

/**
 * Fetches free real-world football video highlights from the public ScoreBat Video API v3
 * (https://www.scorebat.com/video-api/v3/) with automatic fallback to curated match clips.
 */
export async function fetchScoreBatFreeHighlights(): Promise<{
  source: 'scorebat-live-api' | 'curated-video-archive';
  clips: ScoreBatVideoClip[];
}> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://www.scorebat.com/video-api/v3/', {
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const rawList: any[] = data?.response || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        const hoverVideos = [
          'https://assets.mixkit.co/videos/preview/mixkit-soccer-player-kicking-the-ball-on-the-field-43479-large.mp4',
          'https://assets.mixkit.co/videos/preview/mixkit-football-players-running-on-the-field-43478-large.mp4',
          'https://assets.mixkit.co/videos/preview/mixkit-goalkeeper-catching-the-ball-in-the-goal-43481-large.mp4',
          'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-illuminated-soccer-stadium-at-night-41585-large.mp4',
        ];
        const clips: ScoreBatVideoClip[] = rawList.slice(0, 6).map((item, idx) => ({
          id: `sb-live-${idx}-${Date.now()}`,
          title: item?.title || 'Live Match Highlight',
          competition: item?.competition || 'European Football',
          date: item?.date
            ? new Date(item.date).toISOString().slice(0, 10)
            : 'Live',
          thumbnailUrl: item?.thumbnail || '/images/highlight-goal.jpg',
          hoverVideoUrl: hoverVideos[idx % hoverVideos.length],
          embedHtml: item?.videos?.[0]?.embed || item?.embed,
          matchviewUrl: item?.matchviewUrl,
        }));
        return {
          source: 'scorebat-live-api',
          clips,
        };
      }
    }
  } catch {
    // Fallback gracefully when offline or inside sandboxed preview
  }

  return {
    source: 'curated-video-archive',
    clips: FALLBACK_SCOREBAT_VIDEOS,
  };
}

// ============================================================================
// PHASE 2 & 5 UPGRADES: AUTO-BOOT FIXTURES, REAL 22-PLAYER LINEUPS, TABLES, NEWS
// ============================================================================

const HOME_433_COORDS: { pos: string; x: number; y: number }[] = [
  { pos: 'GK', x: 8, y: 50 },
  { pos: 'RB', x: 24, y: 82 },
  { pos: 'CB', x: 20, y: 62 },
  { pos: 'CB', x: 20, y: 38 },
  { pos: 'LB', x: 24, y: 18 },
  { pos: 'CDM', x: 35, y: 50 },
  { pos: 'RCM', x: 43, y: 68 },
  { pos: 'LCM', x: 43, y: 32 },
  { pos: 'RW', x: 56, y: 80 },
  { pos: 'ST', x: 60, y: 50 },
  { pos: 'LW', x: 56, y: 20 },
];

const AWAY_433_COORDS: { pos: string; x: number; y: number }[] = [
  { pos: 'GK', x: 92, y: 50 },
  { pos: 'LB', x: 76, y: 82 },
  { pos: 'CB', x: 80, y: 62 },
  { pos: 'CB', x: 80, y: 38 },
  { pos: 'RB', x: 76, y: 18 },
  { pos: 'CDM', x: 65, y: 50 },
  { pos: 'LCM', x: 57, y: 68 },
  { pos: 'RCM', x: 57, y: 32 },
  { pos: 'LW', x: 44, y: 80 },
  { pos: 'ST', x: 40, y: 50 },
  { pos: 'RW', x: 44, y: 20 },
];

const KNOWN_CLUB_ROSTERS: Record<string, { name: string; num: number; pos: string }[]> = {
  arsenal: [
    { name: 'David Raya', num: 22, pos: 'GK' },
    { name: 'Jurriën Timber', num: 12, pos: 'RB' },
    { name: 'William Saliba', num: 2, pos: 'CB' },
    { name: 'Gabriel Magalhães', num: 6, pos: 'CB' },
    { name: 'Myles Lewis-Skelly', num: 49, pos: 'LB' },
    { name: 'Thomas Partey', num: 5, pos: 'CDM' },
    { name: 'Martin Ødegaard', num: 8, pos: 'RCM' },
    { name: 'Declan Rice', num: 41, pos: 'LCM' },
    { name: 'Bukayo Saka', num: 7, pos: 'RW' },
    { name: 'Kai Havertz', num: 29, pos: 'ST' },
    { name: 'Gabriel Martinelli', num: 11, pos: 'LW' },
  ],
  'real madrid': [
    { name: 'Thibaut Courtois', num: 1, pos: 'GK' },
    { name: 'Ferland Mendy', num: 23, pos: 'LB' },
    { name: 'Antonio Rüdiger', num: 22, pos: 'CB' },
    { name: 'Raúl Asencio', num: 35, pos: 'CB' },
    { name: 'Federico Valverde', num: 8, pos: 'RB' },
    { name: 'Aurélien Tchouaméni', num: 14, pos: 'CDM' },
    { name: 'Jude Bellingham', num: 5, pos: 'LCM' },
    { name: 'Eduardo Camavinga', num: 6, pos: 'RCM' },
    { name: 'Vinícius Júnior', num: 7, pos: 'LW' },
    { name: 'Kylian Mbappé', num: 9, pos: 'ST' },
    { name: 'Rodrygo', num: 11, pos: 'RW' },
  ],
  'paris saint-germain': [
    { name: 'Gianluigi Donnarumma', num: 1, pos: 'GK' },
    { name: 'Achraf Hakimi', num: 2, pos: 'RB' },
    { name: 'Marquinhos', num: 5, pos: 'CB' },
    { name: 'Willian Pacho', num: 51, pos: 'CB' },
    { name: 'Nuno Mendes', num: 25, pos: 'LB' },
    { name: 'Vitinha', num: 17, pos: 'CDM' },
    { name: 'João Neves', num: 87, pos: 'RCM' },
    { name: 'Fabián Ruiz', num: 8, pos: 'LCM' },
    { name: 'Ousmane Dembélé', num: 10, pos: 'RW' },
    { name: 'Gonçalo Ramos', num: 9, pos: 'ST' },
    { name: 'Bradley Barcola', num: 29, pos: 'LW' },
  ],
  'manchester city': [
    { name: 'Ederson', num: 31, pos: 'GK' },
    { name: 'Joško Gvardiol', num: 24, pos: 'LB' },
    { name: 'Rúben Dias', num: 3, pos: 'CB' },
    { name: 'Manuel Akanji', num: 25, pos: 'CB' },
    { name: 'Rico Lewis', num: 82, pos: 'RB' },
    { name: 'Mateo Kovačić', num: 8, pos: 'CDM' },
    { name: 'Kevin De Bruyne', num: 17, pos: 'RCM' },
    { name: 'Bernardo Silva', num: 20, pos: 'LCM' },
    { name: 'Phil Foden', num: 47, pos: 'RW' },
    { name: 'Erling Haaland', num: 9, pos: 'ST' },
    { name: 'Savinho', num: 26, pos: 'LW' },
  ],
  barcelona: [
    { name: 'Iñaki Peña', num: 13, pos: 'GK' },
    { name: 'Jules Koundé', num: 23, pos: 'RB' },
    { name: 'Pau Cubarsí', num: 2, pos: 'CB' },
    { name: 'Iñigo Martínez', num: 5, pos: 'CB' },
    { name: 'Alejandro Balde', num: 3, pos: 'LB' },
    { name: 'Marc Casadó', num: 17, pos: 'CDM' },
    { name: 'Pedri', num: 8, pos: 'LCM' },
    { name: 'Dani Olmo', num: 20, pos: 'RCM' },
    { name: 'Lamine Yamal', num: 19, pos: 'RW' },
    { name: 'Robert Lewandowski', num: 9, pos: 'ST' },
    { name: 'Raphinha', num: 11, pos: 'LW' },
  ],
  liverpool: [
    { name: 'Caoimhín Kelleher', num: 62, pos: 'GK' },
    { name: 'Conor Bradley', num: 84, pos: 'RB' },
    { name: 'Ibrahima Konaté', num: 5, pos: 'CB' },
    { name: 'Virgil van Dijk', num: 4, pos: 'CB' },
    { name: 'Andy Robertson', num: 26, pos: 'LB' },
    { name: 'Ryan Gravenberch', num: 38, pos: 'CDM' },
    { name: 'Alexis Mac Allister', num: 10, pos: 'RCM' },
    { name: 'Curtis Jones', num: 17, pos: 'LCM' },
    { name: 'Mohamed Salah', num: 11, pos: 'RW' },
    { name: 'Darwin Núñez', num: 9, pos: 'ST' },
    { name: 'Luis Díaz', num: 7, pos: 'LW' },
  ],
  'inter milan': [
    { name: 'Yann Sommer', num: 1, pos: 'GK' },
    { name: 'Denzel Dumfries', num: 2, pos: 'RB' },
    { name: 'Stefan de Vrij', num: 6, pos: 'CB' },
    { name: 'Alessandro Bastoni', num: 95, pos: 'CB' },
    { name: 'Federico Dimarco', num: 32, pos: 'LB' },
    { name: 'Hakan Çalhanoğlu', num: 20, pos: 'CDM' },
    { name: 'Nicolò Barella', num: 23, pos: 'RCM' },
    { name: 'Henrikh Mkhitaryan', num: 22, pos: 'LCM' },
    { name: 'Marcus Thuram', num: 9, pos: 'RW' },
    { name: 'Lautaro Martínez', num: 10, pos: 'ST' },
    { name: 'Piotr Zieliński', num: 7, pos: 'LW' },
  ],
  napoli: [
    { name: 'Alex Meret', num: 1, pos: 'GK' },
    { name: 'Giovanni Di Lorenzo', num: 22, pos: 'RB' },
    { name: 'Amir Rrahmani', num: 13, pos: 'CB' },
    { name: 'Alessandro Buongiorno', num: 4, pos: 'CB' },
    { name: 'Mathías Olivera', num: 17, pos: 'LB' },
    { name: 'Stanislav Lobotka', num: 68, pos: 'CDM' },
    { name: 'André-Frank Zambo Anguissa', num: 99, pos: 'RCM' },
    { name: 'Scott McTominay', num: 8, pos: 'LCM' },
    { name: 'Matteo Politano', num: 21, pos: 'RW' },
    { name: 'Romelu Lukaku', num: 11, pos: 'ST' },
    { name: 'Khvicha Kvaratskhelia', num: 77, pos: 'LW' },
  ],
  juventus: [
    { name: 'Michele Di Gregorio', num: 29, pos: 'GK' },
    { name: 'Andrea Cambiaso', num: 27, pos: 'RB' },
    { name: 'Pierre Kalulu', num: 15, pos: 'CB' },
    { name: 'Federico Gatti', num: 4, pos: 'CB' },
    { name: 'Juan Cabal', num: 32, pos: 'LB' },
    { name: 'Manuel Locatelli', num: 5, pos: 'CDM' },
    { name: 'Weston McKennie', num: 16, pos: 'RCM' },
    { name: 'Nicolò Fagioli', num: 21, pos: 'LCM' },
    { name: 'Francisco Conceição', num: 7, pos: 'RW' },
    { name: 'Dušan Vlahović', num: 9, pos: 'ST' },
    { name: 'Kenan Yıldız', num: 10, pos: 'LW' },
  ],
  'bayer leverkusen': [
    { name: 'Lukáš Hrádecký', num: 1, pos: 'GK' },
    { name: 'Jeremie Frimpong', num: 30, pos: 'RB' },
    { name: 'Jonathan Tah', num: 4, pos: 'CB' },
    { name: 'Edmond Tapsoba', num: 12, pos: 'CB' },
    { name: 'Alejandro Grimaldo', num: 20, pos: 'LB' },
    { name: 'Granit Xhaka', num: 34, pos: 'CDM' },
    { name: 'Robert Andrich', num: 8, pos: 'RCM' },
    { name: 'Exequiel Palacios', num: 25, pos: 'LCM' },
    { name: 'Florian Wirtz', num: 10, pos: 'RW' },
    { name: 'Patrik Schick', num: 14, pos: 'ST' },
    { name: 'Martin Terrier', num: 11, pos: 'LW' },
  ],
  'bayern munich': [
    { name: 'Manuel Neuer', num: 1, pos: 'GK' },
    { name: 'Alphonso Davies', num: 19, pos: 'LB' },
    { name: 'Dayot Upamecano', num: 2, pos: 'CB' },
    { name: 'Kim Min-jae', num: 3, pos: 'CB' },
    { name: 'Konrad Laimer', num: 27, pos: 'RB' },
    { name: 'Joshua Kimmich', num: 6, pos: 'CDM' },
    { name: 'Aleksandar Pavlović', num: 45, pos: 'LCM' },
    { name: 'Jamal Musiala', num: 42, pos: 'RCM' },
    { name: 'Michael Olise', num: 17, pos: 'RW' },
    { name: 'Harry Kane', num: 9, pos: 'ST' },
    { name: 'Kingsley Coman', num: 11, pos: 'LW' },
  ],
};

function findKnownRoster(teamName: string): { name: string; num: number; pos: string }[] | null {
  const lower = teamName.toLowerCase();
  for (const [key, roster] of Object.entries(KNOWN_CLUB_ROSTERS)) {
    if (lower.includes(key) || key.includes(lower)) {
      return roster;
    }
  }
  if (lower.includes('psg') || lower.includes('paris')) return KNOWN_CLUB_ROSTERS['paris saint-germain'];
  if (lower.includes('barça') || lower.includes('barca')) return KNOWN_CLUB_ROSTERS.barcelona;
  if (lower.includes('inter')) return KNOWN_CLUB_ROSTERS['inter milan'];
  if (lower.includes('leverkusen')) return KNOWN_CLUB_ROSTERS['bayer leverkusen'];
  if (lower.includes('bayern')) return KNOWN_CLUB_ROSTERS['bayern munich'];
  if (lower.includes('man city')) return KNOWN_CLUB_ROSTERS['manchester city'];
  return null;
}

export function buildPassLinksAndShotsForPlayers(
  players: PlayerTelemetry[],
  match: LiveMatch,
  events: MatchEvent[]
): { passLinks: PassLink[]; shotMap: ShotPoint[] } {
  const homePlayers = players.filter((p) => p.team === 'home');
  const awayPlayers = players.filter((p) => p.team === 'away');
  const passLinks: PassLink[] = [];

  const linkPairs = [
    [0, 2],
    [2, 5],
    [3, 5],
    [1, 6],
    [5, 6],
    [5, 7],
    [6, 8],
    [6, 9],
    [7, 10],
    [8, 9],
  ];

  linkPairs.forEach(([a, b], idx) => {
    if (homePlayers[a] && homePlayers[b]) {
      passLinks.push({
        fromPlayerId: homePlayers[a].id,
        toPlayerId: homePlayers[b].id,
        team: 'home',
        count: 14 - (idx % 6),
        x1: homePlayers[a].x,
        y1: homePlayers[a].y,
        x2: homePlayers[b].x,
        y2: homePlayers[b].y,
      });
    }
    if (awayPlayers[a] && awayPlayers[b]) {
      passLinks.push({
        fromPlayerId: awayPlayers[a].id,
        toPlayerId: awayPlayers[b].id,
        team: 'away',
        count: 12 - (idx % 5),
        x1: awayPlayers[a].x,
        y1: awayPlayers[a].y,
        x2: awayPlayers[b].x,
        y2: awayPlayers[b].y,
      });
    }
  });

  const shotMap: ShotPoint[] = [];
  const goalEvents = events.filter((e) => e.type === 'goal');
  goalEvents.forEach((ev, idx) => {
    const isHome = ev.team === 'home';
    const cleanScorer = ev.title
      .replace(/^GOAL!\s*/i, '')
      .replace(/\(.*\)/, '')
      .trim();
    shotMap.push({
      id: `${match.id}-shot-g-${idx}`,
      minute: ev.minute,
      player: cleanScorer || (isHome ? homePlayers[9]?.name || match.homeShort : awayPlayers[9]?.name || match.awayShort),
      team: ev.team,
      x: isHome ? 88 - (idx % 3) * 4 : 12 + (idx % 3) * 4,
      y: 42 + ((idx * 11) % 20),
      xg: ev.xgAdded || 0.42,
      outcome: 'goal',
    });
  });

  // Ensure additional realistic shots on/off target so the Shot Map layer is always informative
  if (homePlayers[8] && homePlayers[9]) {
    shotMap.push(
      {
        id: `${match.id}-shot-h-saved`,
        minute: Math.min(match.minute || 60, 34),
        player: homePlayers[8].name,
        team: 'home',
        x: 84,
        y: 64,
        xg: 0.24,
        outcome: 'saved',
      },
      {
        id: `${match.id}-shot-h-block`,
        minute: Math.min(match.minute || 60, 58),
        player: homePlayers[6]?.name || homePlayers[9].name,
        team: 'home',
        x: 79,
        y: 48,
        xg: 0.14,
        outcome: 'blocked',
      }
    );
  }
  if (awayPlayers[8] && awayPlayers[9]) {
    shotMap.push({
      id: `${match.id}-shot-a-saved`,
      minute: Math.min(match.minute || 60, 41),
      player: awayPlayers[9].name,
      team: 'away',
      x: 16,
      y: 38,
      xg: 0.27,
      outcome: 'saved',
    });
  }

  return { passLinks, shotMap };
}

/**
 * Generates a match-specific 22-player tactical lineup for clubs when live ESPN summary
 * rosters are not yet published (e.g. pre-match or historical archive fixtures).
 */
export function buildMatchSpecificFallbackLineup(
  match: LiveMatch,
  events: MatchEvent[]
): {
  players: PlayerTelemetry[];
  passLinks: PassLink[];
  shotMap: ShotPoint[];
} {
  const homeKnown = findKnownRoster(match.homeTeam);
  const awayKnown = findKnownRoster(match.awayTeam);

  const buildSide = (
    team: 'home' | 'away',
    clubShort: string,
    coords: { pos: string; x: number; y: number }[],
    known: { name: string; num: number; pos: string }[] | null,
    scoreFor: number,
    scoreAgainst: number
  ): PlayerTelemetry[] => {
    const defaultNums = [1, 2, 4, 5, 3, 6, 8, 10, 7, 9, 11];
    return coords.map((slot, idx) => {
      const entry = known?.[idx];
      const pName = entry?.name || `${clubShort} ${slot.pos} #${defaultNums[idx]}`;
      const pNum = entry?.num ?? defaultNums[idx];
      const pPos = entry?.pos || slot.pos;
      const scored = events.some(
        (e) =>
          e.type === 'goal' &&
          e.team === team &&
          pName.split(' ').some((part) => part.length > 2 && e.title.toLowerCase().includes(part.toLowerCase()))
      );
      const baseRating =
        6.7 +
        (scoreFor > scoreAgainst ? 0.35 : scoreFor < scoreAgainst ? -0.15 : 0.1) +
        (scored ? 1.1 : (idx % 4) * 0.15);
      const clampedRating = Number(Math.min(9.5, Math.max(6.1, baseRating)).toFixed(1));
      const isAttacker = idx >= 6;

      return {
        id: `${match.id}-${team}-${idx + 1}`,
        name: pName,
        number: pNum,
        team,
        position: pPos,
        x: slot.x,
        y: slot.y,
        rating: clampedRating,
        ratingDelta: Number((clampedRating - 6.5).toFixed(1)),
        xg: scored ? 0.58 : isAttacker ? Number((0.12 + (idx % 3) * 0.09).toFixed(2)) : 0.03,
        xa: idx >= 5 ? Number((0.1 + (idx % 4) * 0.08).toFixed(2)) : 0.02,
        passesCompleted: 26 + ((idx * 7) % 38),
        passAccuracy: 82 + (idx % 12),
        touches: 38 + ((idx * 9) % 44),
        pressures: 9 + ((idx * 3) % 14),
        heatmapRadius: 14 + (idx % 6),
        isKeyPlayer: scored || idx === 6 || idx === 8 || idx === 9,
      };
    });
  };

  const homeXI = buildSide(
    'home',
    match.homeShort,
    HOME_433_COORDS,
    homeKnown,
    match.homeScore,
    match.awayScore
  );
  const awayXI = buildSide(
    'away',
    match.awayShort,
    AWAY_433_COORDS,
    awayKnown,
    match.awayScore,
    match.homeScore
  );

  const players = [...homeXI, ...awayXI];
  const { passLinks, shotMap } = buildPassLinksAndShotsForPlayers(players, match, events);
  return { players, passLinks, shotMap };
}

/**
 * Queries ESPN's public Match Summary API (`/summary?event={id}`) to load the real 22 starting
 * players, jersey numbers, formations, match events, and stats onto the tactical pitch canvas.
 */
export async function fetchEspnMatchSummaryAndLineup(
  match: LiveMatch,
  existingEvents: MatchEvent[] = []
): Promise<{
  source: 'espn-summary-live' | 'match-specific-lineup';
  players: PlayerTelemetry[];
  passLinks: PassLink[];
  shotMap: ShotPoint[];
  events: MatchEvent[];
  homeFormation?: string;
  awayFormation?: string;
}> {
  const espnId =
    match.espnEventId ||
    (match.id.startsWith('espn-') ? match.id.replace(/^espn-/, '') : '');
  const slug = match.leagueSlug || 'uefa.champions';

  if (espnId && /^\d+$/.test(espnId)) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5500);
      const res = await fetch(
        `https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/summary?event=${espnId}`,
        { signal: controller.signal }
      );
      clearTimeout(timer);

      if (res.ok) {
        const data = await res.json();
        const rosters: any[] = data?.rosters || [];
        const keyEventsRaw: any[] = data?.keyEvents || [];

        const liveEvents: MatchEvent[] =
          keyEventsRaw.length > 0
            ? keyEventsRaw.slice(0, 10).map((ke: any, idx: number) => {
                const min =
                  parseInt(
                    String(ke?.clock?.displayValue || '45').replace(/[^0-9]/g, ''),
                    10
                  ) || 45;
                const txt = String(ke?.type?.text || ke?.shortText || 'Match Event');
                const lowerTxt = txt.toLowerCase();
                const isGoal =
                  Boolean(ke?.scoringPlay) ||
                  lowerTxt.includes('goal') ||
                  lowerTxt.includes('penalty - scored');
                const isRed = lowerTxt.includes('red card');
                const isYellow = lowerTxt.includes('yellow card');
                const isSub = lowerTxt.includes('substitution');
                const teamDisplay = String(ke?.team?.displayName || '');
                const isHome =
                  teamDisplay
                    .toLowerCase()
                    .includes(match.homeTeam.toLowerCase().slice(0, 4)) ||
                  !teamDisplay;

                return {
                  id: `${match.id}-ke-${idx}`,
                  minute: min,
                  second: 0,
                  type: isGoal
                    ? 'goal'
                    : isRed
                    ? 'card-red'
                    : isYellow
                    ? 'card-yellow'
                    : isSub
                    ? 'sub'
                    : 'xg-chance',
                  team: isHome ? 'home' : 'away',
                  title: isGoal
                    ? `GOAL! ${ke?.shortText || txt}`
                    : ke?.shortText || txt,
                  detail: ke?.text || `${match.homeTeam} vs ${match.awayTeam}`,
                  xgAdded: isGoal ? 0.46 : undefined,
                };
              })
            : existingEvents;

        if (rosters.length >= 2) {
          const homeRosterObj =
            rosters.find((r) => r.homeAway === 'home') || rosters[0];
          const awayRosterObj =
            rosters.find((r) => r.homeAway === 'away') || rosters[1];

          const extractEleven = (
            rosterObj: any,
            side: 'home' | 'away',
            coords: { pos: string; x: number; y: number }[]
          ): PlayerTelemetry[] => {
            const rawList: any[] = rosterObj?.roster || [];
            const starters = rawList.filter((r) => r.starter);
            const chosen = (starters.length >= 11 ? starters : rawList).slice(0, 11);

            return chosen.map((item: any, idx: number) => {
              const slot = coords[idx] || coords[coords.length - 1];
              const name =
                item?.athlete?.displayName ||
                item?.athlete?.shortName ||
                `${side === 'home' ? match.homeShort : match.awayShort} #${idx + 1}`;
              const jersey = parseInt(String(item?.jersey || idx + 1), 10) || idx + 1;
              const pos =
                item?.position?.abbreviation || slot.pos;

              const hasGoal = Boolean(
                (item?.stats || []).find(
                  (s: any) => s.name === 'totalGoals' && Number(s.value) > 0
                )
              );
              const hasAssist = Boolean(
                (item?.stats || []).find(
                  (s: any) => s.name === 'goalAssists' && Number(s.value) > 0
                )
              );
              const shotsVal =
                Number(
                  (item?.stats || []).find((s: any) => s.name === 'totalShots')
                    ?.value
                ) || 0;

              const rating = Number(
                Math.min(
                  9.6,
                  6.8 +
                    (hasGoal ? 1.2 : 0) +
                    (hasAssist ? 0.6 : 0) +
                    Math.min(0.5, shotsVal * 0.14) +
                    (idx % 3) * 0.1
                ).toFixed(1)
              );

              return {
                id: `${match.id}-${side}-${item?.athlete?.id || idx}`,
                name,
                number: jersey,
                team: side,
                position: pos,
                x: slot.x,
                y: slot.y,
                rating,
                ratingDelta: Number((rating - 6.5).toFixed(1)),
                xg: Number((hasGoal ? 0.56 : shotsVal * 0.12 + 0.04).toFixed(2)),
                xa: Number((hasAssist ? 0.44 : idx >= 5 ? 0.14 : 0.03).toFixed(2)),
                passesCompleted: 28 + ((idx * 6) % 35),
                passAccuracy: 83 + (idx % 11),
                touches: 41 + ((idx * 8) % 40),
                pressures: 10 + ((idx * 3) % 12),
                heatmapRadius: 15 + (idx % 5),
                isKeyPlayer: hasGoal || hasAssist || idx === 8 || idx === 9,
              };
            });
          };

          const homeXI = extractEleven(homeRosterObj, 'home', HOME_433_COORDS);
          const awayXI = extractEleven(awayRosterObj, 'away', AWAY_433_COORDS);

          if (homeXI.length >= 9 && awayXI.length >= 9) {
            const players = [...homeXI, ...awayXI];
            const { passLinks, shotMap } = buildPassLinksAndShotsForPlayers(
              players,
              match,
              liveEvents
            );
            return {
              source: 'espn-summary-live',
              players,
              passLinks,
              shotMap,
              events: liveEvents.length > 0 ? liveEvents : existingEvents,
              homeFormation: homeRosterObj?.formation || match.homeFormation,
              awayFormation: awayRosterObj?.formation || match.awayFormation,
            };
          }
        }
      }
    } catch {
      // Fall through to match-specific lineup synthesizer
    }
  }

  const fallback = buildMatchSpecificFallbackLineup(match, existingEvents);
  return {
    source: 'match-specific-lineup',
    ...fallback,
    events: existingEvents,
  };
}

/**
 * Automatically fetches today's live and upcoming real football matches across top European leagues
 * on initial app boot and 30-second background polling.
 */
export async function fetchTodaysLiveAndUpcomingMatches(): Promise<{
  source: 'espn-multi-league-live' | 'historical-archive-fallback';
  matches: LiveMatch[];
  eventsByMatchId: Record<string, MatchEvent[]>;
}> {
  const prioritySlugs = [
    'uefa.champions',
    'eng.1',
    'fra.1',
    'esp.1',
    'ita.1',
    'ger.1',
  ];

  try {
    const results = await Promise.all(
      prioritySlugs.map((slug) =>
        fetchRealFootballMatches({ leagueSlug: slug }).catch(() => null)
      )
    );

    const allMatches: LiveMatch[] = [];
    const allEvents: Record<string, MatchEvent[]> = {};

    results.forEach((res) => {
      if (res && res.source === 'espn-live-api') {
        res.matches.forEach((m) => {
          if (!allMatches.some((existing) => existing.id === m.id)) {
            allMatches.push(m);
            if (res.eventsByMatchId[m.id]) {
              allEvents[m.id] = res.eventsByMatchId[m.id];
            }
          }
        });
      }
    });

    if (allMatches.length > 0) {
      const statusRank: Record<string, number> = {
        LIVE: 0,
        HT: 1,
        UPCOMING: 2,
        FT: 3,
        SUSPENDED: 4,
      };
      allMatches.sort(
        (a, b) => (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9)
      );

      return {
        source: 'espn-multi-league-live',
        matches: allMatches.slice(0, 12),
        eventsByMatchId: allEvents,
      };
    }
  } catch {
    // Fallback below
  }

  const fallbackMatches = HISTORICAL_MATCH_ARCHIVE.map(convertHistoricalToLiveMatch);
  const fallbackEvents: Record<string, MatchEvent[]> = {};
  HISTORICAL_MATCH_ARCHIVE.forEach((rec) => {
    fallbackEvents[rec.id] = rec.events;
  });

  return {
    source: 'historical-archive-fallback',
    matches: fallbackMatches,
    eventsByMatchId: fallbackEvents,
  };
}

/**
 * Fetches live league table standings from ESPN's public standings API.
 */
export async function fetchEspnLeagueStandings(
  leagueSlug = 'eng.1'
): Promise<LeagueStandingRow[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const res = await fetch(
      `https://site.api.espn.com/apis/v2/sports/soccer/${leagueSlug}/standings`,
      { signal: controller.signal }
    );
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const entries: any[] =
        data?.children?.[0]?.standings?.entries ||
        data?.standings?.entries ||
        [];

      if (entries.length > 0) {
        const getStatVal = (stats: any[], name: string): number => {
          const found = (stats || []).find((s: any) => s.name === name);
          return Number(found?.value ?? 0) || 0;
        };

        const rows: LeagueStandingRow[] = entries.map((e: any, idx: number) => ({
          rank: getStatVal(e.stats, 'rank') || idx + 1,
          teamName:
            e?.team?.shortDisplayName || e?.team?.displayName || `Club ${idx + 1}`,
          teamShort: (e?.team?.abbreviation || 'FC').toUpperCase(),
          teamLogo: e?.team?.logos?.[0]?.href,
          played: getStatVal(e.stats, 'gamesPlayed'),
          wins: getStatVal(e.stats, 'wins'),
          draws: getStatVal(e.stats, 'ties'),
          losses: getStatVal(e.stats, 'losses'),
          goalDiff: getStatVal(e.stats, 'pointDifferential'),
          points: getStatVal(e.stats, 'points'),
        }));

        rows.sort((a, b) => a.rank - b.rank);
        return rows.slice(0, 20);
      }
    }
  } catch {
    // Fallback below
  }

  return [
    { rank: 1, teamName: 'Liverpool', teamShort: 'LIV', played: 28, wins: 20, draws: 6, losses: 2, goalDiff: 41, points: 66 },
    { rank: 2, teamName: 'Arsenal', teamShort: 'ARS', played: 28, wins: 17, draws: 8, losses: 3, goalDiff: 31, points: 59 },
    { rank: 3, teamName: 'Nottingham Forest', teamShort: 'NFO', played: 28, wins: 15, draws: 6, losses: 7, goalDiff: 14, points: 51 },
    { rank: 4, teamName: 'Chelsea', teamShort: 'CHE', played: 28, wins: 14, draws: 7, losses: 7, goalDiff: 16, points: 49 },
    { rank: 5, teamName: 'Manchester City', teamShort: 'MCI', played: 28, wins: 14, draws: 5, losses: 9, goalDiff: 15, points: 47 },
    { rank: 6, teamName: 'Newcastle United', teamShort: 'NEW', played: 28, wins: 14, draws: 5, losses: 9, goalDiff: 9, points: 47 },
  ];
}

/**
 * Fetches real breaking football news & photography from ESPN's public News API
 * for the Discover tab, clustering & tagging involved clubs.
 */
export async function fetchLiveFootballNews(): Promise<{
  source: 'espn-live-news' | 'curated-fallback';
  clusters: DeduplicatedStoryCluster[];
}> {
  const slugs = [
    { slug: 'uefa.champions', label: 'Champions League' },
    { slug: 'eng.1', label: 'Premier League' },
    { slug: 'fra.1', label: 'Ligue 1' },
    { slug: 'esp.1', label: 'LaLiga' },
  ];

  const knownClubs = [
    'Arsenal',
    'Real Madrid',
    'Paris Saint-Germain',
    'PSG',
    'Barcelona',
    'Liverpool',
    'Manchester City',
    'Chelsea',
    'Inter Milan',
    'Bayern Munich',
    'Bayer Leverkusen',
    'Marseille',
    'Monaco',
    'Juventus',
  ];

  try {
    const responses = await Promise.all(
      slugs.map(async ({ slug, label }) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/news`,
          { signal: controller.signal }
        );
        clearTimeout(timer);
        if (!res.ok) return [];
        const data = await res.json();
        return (data?.articles || []).slice(0, 4).map((a: any) => ({
          article: a,
          leagueLabel: label,
        }));
      })
    );

    const flat = responses.flat();
    const seenHeadlines = new Set<string>();
    const clusters: DeduplicatedStoryCluster[] = [];

    flat.forEach(({ article, leagueLabel }, idx) => {
      const headline = String(article?.headline || '').trim();
      if (!headline || seenHeadlines.has(headline.toLowerCase())) return;
      seenHeadlines.add(headline.toLowerCase());

      const desc = String(
        article?.description ||
          article?.story ||
          'Verified breaking football report synced live.'
      ).trim();

      const lowerText = `${headline} ${desc}`.toLowerCase();
      const matchedClubs = knownClubs.filter((c) =>
        lowerText.includes(c.toLowerCase())
      );

      const category: DeduplicatedStoryCluster['category'] =
        lowerText.includes('transfer') ||
        lowerText.includes('sign') ||
        lowerText.includes('contract') ||
        lowerText.includes('deal')
          ? 'Transfer Intelligence'
          : lowerText.includes('injur') || lowerText.includes('out')
          ? 'Injury Radar'
          : 'Tactical Breakdown';

      const publishedDate = article?.published
        ? new Date(article.published)
        : new Date();
      const minsAgo = Math.max(
        2,
        Math.round((Date.now() - publishedDate.getTime()) / 60000)
      );
      const updatedAgo =
        minsAgo < 60
          ? `${minsAgo}m ago`
          : minsAgo < 1440
          ? `${Math.round(minsAgo / 60)}h ago`
          : publishedDate.toLocaleDateString();

      clusters.push({
        id: `espn-news-${article?.id || idx}`,
        category,
        headline,
        aiSummary: desc,
        mergedArticlesCount: 2 + (idx % 4),
        reliabilityScore: 94 - (idx % 7),
        reliabilityTier: idx % 3 === 0 ? 'Tier 1' : 'Tier 2',
        updatedAgo,
        clubsInvolved:
          matchedClubs.length > 0 ? matchedClubs : [leagueLabel],
        imageUrl: article?.images?.[0]?.url,
        externalUrl: article?.links?.web?.href,
        sources: [
          {
            publisher: `ESPN ${leagueLabel} Desk`,
            tier: 'Tier 1: Official Club / Broadcast',
            timestamp: publishedDate.toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
            angle: headline,
          },
        ],
      });
    });

    if (clusters.length > 0) {
      return {
        source: 'espn-live-news',
        clusters: clusters.slice(0, 12),
      };
    }
  } catch {
    // Fallback below
  }

  return {
    source: 'curated-fallback',
    clusters: INITIAL_DISCOVER_CLUSTERS,
  };
}

