import React, { useState } from 'react';
import {
  Bot,
  Lock,
  MessageSquare,
  Send,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { useScorecer } from '../../context/ScorecerContext';
import { SUPPORTED_LEAGUE_FEEDS } from '../../services/footballDataService';

export const MatchCompanionDrawer: React.FC = () => {
  const {
    uiLanguage,
    activeMatch,
    aiChatMessages,
    sendAIChatMessage,
    isAiStreaming,
    isAuthenticated,
    openAuthModal,
    squads,
    activeSquadId,
    setActiveSquadId,
    squadMessages,
    sendSquadMessage,
    leagueStandings,
    standingsLeagueSlug,
    setStandingsLeagueSlug,
    isLoadingStandings,
    pureTacticalMode,
  } = useScorecer();

  const isFr = uiLanguage === 'fr';
  const [panelTab, setPanelTab] = useState<'ai' | 'squad' | 'standings'>('ai');
  const [aiQuery, setAiQuery] = useState<string>('');
  const [squadInput, setSquadInput] = useState<string>('');

  const quickPrompts = isFr
    ? [
        `Pourquoi ${activeMatch.homeTeam} domine-t-il ou souffre-t-il dans ce match ?`,
        `Qui est le joueur le plus décisif de ${activeMatch.homeShort} vs ${activeMatch.awayShort} ?`,
        `Analyse les xG (${activeMatch.homeXG.toFixed(2)} vs ${activeMatch.awayXG.toFixed(2)}) et la tactique.`,
      ]
    : [
        `What is deciding ${activeMatch.homeTeam} vs ${activeMatch.awayTeam} tactically right now?`,
        `Who is the standout player on the pitch in ${activeMatch.homeShort} vs ${activeMatch.awayShort}?`,
        `Break down the ${activeMatch.homeXG.toFixed(2)} vs ${activeMatch.awayXG.toFixed(2)} xG battle.`,
      ];

  const currentSquad =
    squads.find((s) => s.id === activeSquadId) || squads[0];
  const currentSquadMsgs = squadMessages
    .filter((m) => m.squadId === currentSquad?.id)
    .slice(-8);

  const handleAskAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim() || isAiStreaming) return;
    const q = aiQuery.trim();
    setAiQuery('');
    await sendAIChatMessage(q);
  };

  const handleSendSquad = (e: React.FormEvent) => {
    e.preventDefault();
    if (!squadInput.trim()) return;
    sendSquadMessage(squadInput.trim(), undefined, 'match-day-thread');
    setSquadInput('');
  };

  return (
    <section
      id="match-companion-hub"
      className="border-b border-[#162B1E] py-14 px-6 bg-[#06100A]"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8FF01]">
              {isFr
                ? 'COMPAGNON DE MATCH EN DIRECT · SANS QUITTER LE TERRAIN'
                : 'LIVE MATCH COMPANION · STAY ON THE PITCH'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {isFr
                ? `Interrogez l’IA, discutez en Squad & suivez le classement`
                : `Ask Scorecer AI, chat with your Squad & check live standings`}
            </h2>
          </div>

          {/* 3-Tab Switcher */}
          <div className="inline-flex rounded-xl bg-[#08140C] border border-[#1A3324] p-1 gap-1 self-start">
            <button
              onClick={() => setPanelTab('ai')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                panelTab === 'ai'
                  ? 'bg-[#B8FF01] text-[#050D08]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{isFr ? 'Assistant IA' : 'Ask Scorecer AI'}</span>
            </button>

            {!pureTacticalMode && (
              <button
                onClick={() => setPanelTab('squad')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  panelTab === 'squad'
                    ? 'bg-[#B8FF01] text-[#050D08]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Squad Chat</span>
              </button>
            )}

            <button
              onClick={() => setPanelTab('standings')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                panelTab === 'standings'
                  ? 'bg-[#B8FF01] text-[#050D08]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{isFr ? 'Classement' : 'Standings'}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: LIVE STREAMING MATCH AI (POWERED BY SUPABASE EDGE FUNCTION) */}
        {panelTab === 'ai' && (
          <div className="rounded-2xl bg-[#08140C] border border-[#162B1E] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#162B1E]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B8FF01]" />
                <span className="text-sm font-bold text-white">
                  {activeMatch.homeTeam} {activeMatch.homeScore}–
                  {activeMatch.awayScore} {activeMatch.awayTeam} ({activeMatch.minute}
                  &apos;)
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#00F59B]">
                {isFr
                  ? '● IA ancrée dans les données du match en direct'
                  : '● Grounded in live match telemetry'}
              </span>
            </div>

            {/* 1-Click Match-Specific Prompt Chips */}
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  disabled={isAiStreaming}
                  onClick={() => sendAIChatMessage(prompt)}
                  className="px-3 py-1.5 rounded-lg bg-[#0B1B11] hover:bg-[#122B1B] border border-[#1E3B29] text-xs text-slate-200 hover:text-[#B8FF01] transition-colors cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Messages Feed */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {aiChatMessages.slice(-4).map((msg) =>
                msg.sender === 'user' ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="px-4 py-2.5 rounded-xl bg-[#12261A] border border-[#1F3B2A] text-xs sm:text-sm text-white max-w-lg">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className="flex justify-start">
                    <div className="p-4 rounded-xl bg-[#050D08] border border-[#1A3324] max-w-2xl space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#B8FF01]">
                          SCORECER AI · {msg.timestamp}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {msg.text}
                      </p>
                      {msg.telemetryCitations && msg.telemetryCitations.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {msg.telemetryCitations.slice(0, 3).map((cit, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-[#0B1A11] border border-[#162B1E] font-mono text-[10px] text-slate-400"
                            >
                              {cit}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleAskAi} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder={
                  isFr
                    ? `Posez une question sur ${activeMatch.homeTeam} vs ${activeMatch.awayTeam}...`
                    : `Ask anything about ${activeMatch.homeTeam} vs ${activeMatch.awayTeam}...`
                }
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#050D08] border border-[#1A3324] focus:border-[#B8FF01] text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                disabled={isAiStreaming}
                className="px-5 py-2.5 rounded-xl bg-[#B8FF01] hover:bg-[#c8ff38] disabled:opacity-60 text-[#050D08] font-bold text-xs sm:text-sm cursor-pointer inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isFr ? 'Demander' : 'Ask AI'}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: INLINE SQUAD LIVE CHAT */}
        {panelTab === 'squad' && (
          <div className="rounded-2xl bg-[#08140C] border border-[#162B1E] p-5 sm:p-6 space-y-4">
            {!isAuthenticated ? (
              <div className="py-8 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-xl bg-[#B8FF01]/15 border border-[#B8FF01]/40 flex items-center justify-center text-[#B8FF01]">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  {isFr
                    ? 'Connectez-vous pour discuter en direct avec votre Squad'
                    : 'Sign in to chat live with your Squad while watching'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                  {isFr
                    ? 'Créez un salon privé, invitez vos amis par lien et partagez des cartes xG en temps réel.'
                    : 'Join real-time Supabase Squad rooms, invite friends via link, and share live xG cards mid-match.'}
                </p>
                <div className="flex justify-center gap-3 pt-1">
                  <button
                    onClick={() => openAuthModal('signin')}
                    className="px-5 py-2.5 rounded-xl bg-[#B8FF01] text-[#050D08] font-bold text-xs cursor-pointer"
                  >
                    {isFr ? 'Se connecter' : 'Sign in'}
                  </button>
                  <button
                    onClick={() => openAuthModal('signup')}
                    className="px-5 py-2.5 rounded-xl bg-[#050D08] border border-[#1E3B29] text-white font-semibold text-xs cursor-pointer"
                  >
                    {isFr ? 'Créer un compte' : 'Create free account'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#162B1E]">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#B8FF01]" />
                    <select
                      value={currentSquad?.id || ''}
                      onChange={(e) => setActiveSquadId(e.target.value)}
                      className="bg-[#050D08] border border-[#1E3B29] rounded-lg px-3 py-1.5 text-xs font-semibold text-white outline-none"
                    >
                      {squads.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.clubTag})
                        </option>
                      ))}
                    </select>
                  </div>
                  {currentSquad?.inviteCode && (
                    <span className="font-mono text-xs text-[#B8FF01]">
                      {isFr ? 'Code Squad :' : 'Invite Code:'}{' '}
                      <strong>{currentSquad.inviteCode}</strong>
                    </span>
                  )}
                </div>

                <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {currentSquadMsgs.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">
                      {isFr
                        ? 'Lancez la discussion sur le match en cours !'
                        : 'Kick off the matchday conversation with your Squad!'}
                    </p>
                  ) : (
                    currentSquadMsgs.map((m) => (
                      <div
                        key={m.id}
                        className="p-3 rounded-xl bg-[#050D08] border border-[#162B1E] space-y-1"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-white">
                            {m.author}{' '}
                            <span className="font-mono text-slate-400">
                              {m.authorHandle}
                            </span>
                          </span>
                          <span className="font-mono text-slate-500">
                            {m.timestamp}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200">
                          {m.text}
                        </p>
                        {m.voiceNoteUrl && (
                          <audio
                            controls
                            src={m.voiceNoteUrl}
                            className="h-8 w-full max-w-xs mt-1"
                          />
                        )}
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleSendSquad}
                  className="flex items-center gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={squadInput}
                    onChange={(e) => setSquadInput(e.target.value)}
                    placeholder={
                      isFr
                        ? 'Réagir en direct dans votre Squad...'
                        : 'Drop a live match reaction into your Squad...'
                    }
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#050D08] border border-[#1A3324] focus:border-[#B8FF01] text-sm text-white placeholder:text-slate-500 outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#B8FF01] hover:bg-[#c8ff38] text-[#050D08] font-bold text-xs sm:text-sm cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Envoyer' : 'Send'}</span>
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        {/* TAB 3: LIVE ESPN LEAGUE STANDINGS */}
        {panelTab === 'standings' && (
          <div className="rounded-2xl bg-[#08140C] border border-[#162B1E] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_LEAGUE_FEEDS.map((lg) => {
                  const active = standingsLeagueSlug === lg.slug;
                  return (
                    <button
                      key={lg.slug}
                      onClick={() => setStandingsLeagueSlug(lg.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#B8FF01] text-[#050D08] border-[#B8FF01] font-bold'
                          : 'bg-[#050D08] text-slate-300 border-[#162B1E] hover:border-[#B8FF01]/40'
                      }`}
                    >
                      {isFr ? lg.nameFr : lg.nameEn}
                    </button>
                  );
                })}
              </div>
              {isLoadingStandings && (
                <span className="font-mono text-xs text-[#B8FF01]">
                  {isFr ? 'Mise à jour...' : 'Refreshing table...'}
                </span>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#162B1E] font-mono text-[11px] uppercase text-slate-400">
                    <th className="py-2.5 px-2">#</th>
                    <th className="py-2.5 px-2">{isFr ? 'Club' : 'Club'}</th>
                    <th className="py-2.5 px-2 text-center">
                      {isFr ? 'MJ' : 'P'}
                    </th>
                    <th className="py-2.5 px-2 text-center">
                      {isFr ? 'V' : 'W'}
                    </th>
                    <th className="py-2.5 px-2 text-center">
                      {isFr ? 'N' : 'D'}
                    </th>
                    <th className="py-2.5 px-2 text-center">
                      {isFr ? 'D' : 'L'}
                    </th>
                    <th className="py-2.5 px-2 text-center">
                      {isFr ? 'Diff' : 'GD'}
                    </th>
                    <th className="py-2.5 px-2 text-right font-bold text-[#B8FF01]">
                      PTS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#162B1E]/60 tabular-nums">
                  {leagueStandings.slice(0, 12).map((row) => {
                    const isHighlighted =
                      activeMatch.homeTeam
                        .toLowerCase()
                        .includes(row.teamName.toLowerCase()) ||
                      activeMatch.awayTeam
                        .toLowerCase()
                        .includes(row.teamName.toLowerCase());
                    return (
                      <tr
                        key={`${row.rank}-${row.teamName}`}
                        className={
                          isHighlighted
                            ? 'bg-[#B8FF01]/10 text-white font-semibold'
                            : 'hover:bg-[#0B1A11]/60 text-slate-200'
                        }
                      >
                        <td className="py-2.5 px-2 font-mono text-xs text-slate-400">
                          {row.rank}
                        </td>
                        <td className="py-2.5 px-2">
                          <div className="flex items-center gap-2.5">
                            {row.teamLogo ? (
                              <img
                                src={row.teamLogo}
                                alt={row.teamName}
                                className="w-5 h-5 object-contain shrink-0"
                              />
                            ) : (
                              <span className="w-5 h-5 rounded-full bg-[#162B1E] text-[9px] font-mono flex items-center justify-center">
                                {row.teamShort.slice(0, 2)}
                              </span>
                            )}
                            <span>{row.teamName}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono">
                          {row.played}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono">
                          {row.wins}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono">
                          {row.draws}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono">
                          {row.losses}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono">
                          {row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono font-bold text-[#B8FF01]">
                          {row.points}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
