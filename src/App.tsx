/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, SkipForward, SkipBack, Search, Sparkles, Send, Trash2, Heart, Music, Globe } from "lucide-react";
import { MOODS, STR, EXAMPLES, SEED_NOTES_EN, SEED_NOTES_ZH, NOTE_COLORS, score } from "./data";
import { MoodItem, NoteItem, LanguageType } from "./types";
import { playCutePop, playCuteChirp, playCuteVinylScratch, playSweetChime, playBoop } from "./audio";

// Helper to stringify JSON safely, preventing circular references or non-serializable objects (like DOM elements or React internal FiberNode properties)
function safeJsonStringify(obj: any): string {
  const seen = new WeakSet();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) {
        return undefined; // skip circular references
      }
      seen.add(value);
      // Strip DOM elements and React Fiber nodes which cause circular structure issues
      if (
        value instanceof HTMLElement ||
        "nodeType" in value ||
        (value.constructor && value.constructor.name === "HTMLDivElement") ||
        key.startsWith("__react") ||
        value.$$typeof
      ) {
        return undefined;
      }
    }
    return value;
  });
}

export default function App() {
  const [lang, setLang] = useState<LanguageType>("en");
  const [vibeInput, setVibeInput] = useState<string>("");
  const [lastQuery, setLastQuery] = useState<string>("");
  const [cursor, setCursor] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Scored and sorted list of moods based on query
  const [currentResults, setCurrentResults] = useState<{ g: MoodItem; sim: number }[]>(() =>
    MOODS.map(m => ({ g: m, sim: 0 }))
  );

  // Persistent notes state
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    try {
      const stored = localStorage.getItem("mj_notes_v1");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e: any) {
      console.error("Local storage lookup failed", e?.message || String(e));
    }
    return [];
  });

  const [newNoteText, setNewNoteText] = useState<string>("");

  const cursorRef = useRef<number>(cursor);
  const resultsRef = useRef(currentResults);

  // Synchronize refs
  useEffect(() => {
    cursorRef.current = cursor;
  }, [cursor]);

  useEffect(() => {
    resultsRef.current = currentResults;
  }, [currentResults]);

  // Sync notes to local storage safely tracking and pruning DOM elements & circular variables
  useEffect(() => {
    try {
      if (notes) {
        // Enforce strong typing and absolute serialization purity by mapping to string primitive fields
        const sanitized = Array.isArray(notes) ? notes.map(n => {
          if (!n || typeof n !== "object") return null;
          return {
            id: n.id ? String(n.id) : undefined,
            text: n.text ? String(n.text) : "",
            color: n.color ? String(n.color) : "n-yellow",
            rot: typeof n.rot === "number" ? n.rot : 0
          };
        }).filter(Boolean) as NoteItem[] : [];

        localStorage.setItem("mj_notes_v1", safeJsonStringify(sanitized));
      }
    } catch (e: any) {
      console.error("Local storage save failed", e?.message || String(e));
    }
  }, [notes]);

  // Set bilingual document metadata
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  }, [lang]);

  const currentItem = currentResults[cursor]?.g;

  // Active track state for the background YouTube frame
  const [initialVideoId] = useState<string>(() => {
    return MOODS[0]?.ytId || "SrJirC0wgcU";
  });
  const [activeVideoId, setActiveVideoId] = useState<string>(() => {
    return MOODS[0]?.ytId || "SrJirC0wgcU";
  });

  const activeVideoIdRef = useRef<string>(activeVideoId);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const playerRef = useRef<any>(null);
  const [playerReady, setPlayerReady] = useState<boolean>(false);

  useEffect(() => {
    activeVideoIdRef.current = activeVideoId;
  }, [activeVideoId]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (currentItem?.ytId) {
      setActiveVideoId(currentItem.ytId);
    }
  }, [cursor, currentResults, currentItem?.ytId]);

  // Synchronize playing states with the YouTube Player instance
  useEffect(() => {
    if (playerRef.current && playerReady) {
      try {
        const state = playerRef.current.getPlayerState?.();
        if (isPlaying) {
          if (state !== 1) { // YT.PlayerState.PLAYING
            playerRef.current.unMute?.();
            playerRef.current.setVolume?.(100);
            playerRef.current.playVideo?.();
          }
        } else {
          if (state === 1) { // YT.PlayerState.PLAYING
            playerRef.current.pauseVideo?.();
          }
        }
      } catch (e: any) {
        console.warn("player error on isPlaying sync", e?.message || String(e));
      }
    }
  }, [isPlaying, playerReady]);

  // Synchronize activeVideoId changes with the YouTube Player instance
  useEffect(() => {
    if (playerRef.current && playerReady && activeVideoId) {
      try {
        const currentUrl = playerRef.current.getVideoUrl?.() || "";
        const isAlreadyThisVideo = currentUrl.includes(activeVideoId);

        if (!isAlreadyThisVideo) {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(100);
          if (isPlaying) {
            playerRef.current.loadVideoById?.({
              videoId: activeVideoId,
              suggestedQuality: "default"
            });
          } else {
            playerRef.current.cueVideoById?.({
              videoId: activeVideoId,
              suggestedQuality: "default"
            });
          }
        }
      } catch (e: any) {
        console.warn("player error on activeVideoId sync", e?.message || String(e));
      }
    }
  }, [activeVideoId, playerReady]);

  // Initialize YouTube Iframe API
  useEffect(() => {
    const initPlayer = () => {
      if (playerRef.current) return;
      try {
        playerRef.current = new (window as any).YT.Player("player", {
          videoId: initialVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            origin: typeof window !== "undefined" ? window.location.origin : undefined,
          },
          events: {
            onReady: () => {
              setPlayerReady(true);
              const currentVid = activeVideoIdRef.current;
              if (currentVid) {
                try {
                  playerRef.current.unMute?.();
                  playerRef.current.setVolume?.(100);
                  if (isPlayingRef.current) {
                    playerRef.current.loadVideoById?.({
                      videoId: currentVid,
                      suggestedQuality: "default"
                    });
                  } else {
                    playerRef.current.cueVideoById?.({
                      videoId: currentVid,
                      suggestedQuality: "default"
                    });
                  }
                } catch (e: any) {
                  console.warn("onReady loadVideoById error", e?.message || String(e));
                }
              }
            },
            onStateChange: (event: any) => {
              const state = event.data;
              if (state === 1) { // PLAYING
                setIsPlaying(true);
              } else if (state === 2) { // PAUSED
                setIsPlaying(false);
              } else if (state === 0) { // ENDED
                handleNext();
              }
            },
            onError: (err: any) => {
              const errorCode = err && typeof err === "object" ? err.data : err;
              console.warn("YT player encountered error, attempting recovery, error code:", errorCode);
            }
          },
        });
      } catch (err: any) {
        console.error("Failed to construct YT.Player", err?.message || String(err));
      }
    };

    if (!(window as any).YT || !(window as any).YT.Player) {
      (window as any).onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
      
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName("script")[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
    } else {
      initPlayer();
    }
  }, []);

  // Update track cover or title when player loads new track
  const playCurrentItem = (videoId: string) => {
    playCuteVinylScratch();
    if (videoId) {
      setActiveVideoId(videoId);
      if (playerRef.current && playerReady) {
        try {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(100);
          if (isPlaying) {
            playerRef.current.loadVideoById?.({
              videoId: videoId,
              suggestedQuality: "default"
            });
          } else {
            playerRef.current.cueVideoById?.({
              videoId: videoId,
              suggestedQuality: "default"
            });
          }
        } catch (e: any) {
          console.warn("load/cue video error", e?.message || String(e));
        }
      }
    }
  };

  // Search filter matching
  const handleSearch = (customQuery?: string) => {
    const q = (customQuery !== undefined ? customQuery : vibeInput).trim();
    setLastQuery(q);
    playCuteChirp();
    
    if (q) {
      const sorted = MOODS.map(m => ({
        g: m,
        sim: score(q, m),
      })).sort((a, b) => b.sim - a.sim);
      setCurrentResults(sorted);
    } else {
      setCurrentResults(MOODS.map(m => ({ g: m, sim: 0 })));
    }
    setCursor(0);
    const targetVideo = q 
      ? MOODS.map(m => ({ g: m, sim: score(q, m) })).sort((a, b) => b.sim - a.sim)[0].g.ytId
      : MOODS[0].ytId;
    
    playCurrentItem(targetVideo);
  };

  // Select a random track
  const handleShuffle = () => {
    const randomIndex = Math.floor(Math.random() * MOODS.length);
    setLastQuery("");
    setVibeInput("");
    playCuteChirp();
    setCurrentResults(MOODS.map(m => ({ g: m, sim: 0 })));
    setCursor(randomIndex);
    playCurrentItem(MOODS[randomIndex].ytId);
  };

  const handlePrev = () => {
    const len = currentResults.length;
    const nextCursor = (cursor - 1 + len) % len;
    playBoop();
    setCursor(nextCursor);
    playCurrentItem(currentResults[nextCursor].g.ytId);
  };

  const handleNext = () => {
    const len = resultsRef.current.length;
    const nextCursor = (cursorRef.current + 1) % len;
    playBoop();
    setCursor(nextCursor);
    playCurrentItem(resultsRef.current[nextCursor].g.ytId);
  };

  const togglePlayerPlayback = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    playCutePop();
    
    if (playerRef.current && playerReady) {
      try {
        if (nextPlaying) {
          playerRef.current.unMute?.();
          playerRef.current.setVolume?.(100);
          playerRef.current.playVideo?.();
        } else {
          playerRef.current.pauseVideo?.();
        }
      } catch (e: any) {
        console.warn("direct togglePlayerPlayback error", e?.message || String(e));
      }
    }
  };

  // Note Board handlers
  const handleAddNote = () => {
    const txt = newNoteText.trim();
    if (!txt) return;
    playSweetChime();
    const rotation = Math.round((Math.random() * 8 - 4) * 10) / 10;
    const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    const newNote: NoteItem = {
      id: "note-" + Date.now(),
      text: txt,
      color,
      rot: rotation,
    };
    setNotes(prev => [...prev, newNote]);
    setNewNoteText("");
  };

  const handleDeleteNote = (idx: number) => {
    playBoop();
    setNotes(prev => prev.filter((_, i) => i !== idx));
  };

  // Helper bindings
  const t = STR[lang];
  const matchValue = currentResults[cursor]?.sim || 0;
  const matchPct = lastQuery ? Math.min(100, Math.round(matchValue * 100)) : 0;
  const activeSeedNotes = lang === "en" ? SEED_NOTES_EN : SEED_NOTES_ZH;

  return (
    <div className="wrap">
      {/* Visual background squiggles approved by visual design check */}
      <svg className="squig s1" width="90" height="150" viewBox="0 0 90 150" fill="none">
        <path d="M45 8 C 12 28, 78 50, 45 72 C 12 94, 78 116, 45 142" stroke="#2C6BE6" strokeWidth="20" strokeLinecap="round" />
      </svg>
      <svg className="squig s2" width="150" height="90" viewBox="0 0 150 90" fill="none">
        <path d="M8 45 C 28 12, 50 78, 72 45 C 94 12, 116 78, 142 45" stroke="#FFC83D" strokeWidth="20" strokeLinecap="round" />
      </svg>

      {/* HEADER BAR */}
      <header className="card p-4 md:p-6 mb-6 flex flex-wrap items-center justify-between gap-4 bg-[#FF8FB1]">
        <div className="brand">
          <div 
            className="logo cursor-pointer animate-none overflow-hidden p-0" 
            style={{ backgroundColor: "#29C6FF" }}
            onClick={handleShuffle}
            title={lang === "zh" ? "隨機點播" : "Shuffle Track"}
          >
            <svg 
              viewBox="0 0 100 100" 
              className="w-full h-full object-cover scale-[1.05]" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Hair back block to avoid gaps */}
              <path d="M 28,15 Q 16,35 22,50 L 76,45 Q 82,25 68,15 Z" fill="#241C16" />
              
              {/* Face/Head */}
              <path d="M 24,46 C 24,28 72,28 72,46 C 72,66 68,80 48,80 C 28,80 24,66 24,46 Z" fill="#FFC5BD" stroke="#241C16" strokeWidth="4.5" strokeLinejoin="round" />
              
              {/* Ear */}
              <path d="M 70,44 C 74,44 78,48 78,54 C 78,58 74,61 69,59" fill="#FFC5BD" stroke="#241C16" strokeWidth="4.5" strokeLinecap="round" />
              
              {/* Hair top wavy/curly */}
              <path d="M 25,38 C 22,34 22,26 27,22 C 32,18 36,18 41,18 C 45,18 49,15 54,16 C 59,17 64,15 68,18 C 72,21 76,26 77,32 C 78,38 74,42 70,44 C 65,45 61,42 61,42 L 46,32 L 25,38 Z" fill="#241C16" stroke="#241C16" strokeWidth="1" strokeLinejoin="round" />
              
              {/* Sideburns (grey) */}
              <path d="M 70,36 L 70,44 L 66,42 Z" fill="#939CAE" stroke="#241C16" strokeWidth="1" />

              {/* Eyebrows */}
              <path d="M 33,33 C 36,30 40,32 42,35" stroke="#241C16" strokeWidth="4" strokeLinecap="round" />
              <path d="M 52,38 C 55,34 60,34 64,37" stroke="#241C16" strokeWidth="4" strokeLinecap="round" />

              {/* Eyes (looking left) */}
              <ellipse cx="33" cy="42" rx="4" ry="5.5" fill="#241C16" />
              <ellipse cx="56" cy="44" rx="4" ry="5.5" fill="#241C16" />

              {/* Nose */}
              <path d="M 44,45 Q 40,49 42,54 Q 45,55 45,52" stroke="#241C16" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

              {/* Mouth (Puckered whistling mouth) */}
              <path d="M 39,63 C 37,60 41,56 44,59 C 47,62 45,67 41,66 C 39,65 39,64 39,63" fill="#FFC5BD" stroke="#241C16" strokeWidth="4.5" strokeLinejoin="round" />
              {/* Tongue/inside detail */}
              <path d="M 41,61 L 43,64" stroke="#241C16" strokeWidth="2.5" strokeLinecap="round" />

              {/* Yellow shirt & suspenders visible at the bottom of the circle */}
              <path d="M 12,86 C 25,75 75,75 88,86" stroke="#241C16" strokeWidth="10" strokeLinecap="round" />
              <path d="M 15,86 Q 48,74 85,86 L 85,110 L 15,110 Z" fill="#FFE500" />
              {/* Suspenders */}
              <path d="M 28,82 L 28,110" stroke="#7A8090" strokeWidth="10" />
              <path d="M 22,82 L 22,110" stroke="#241C16" strokeWidth="2" />
              <path d="M 34,82 L 34,110" stroke="#241C16" strokeWidth="2" />
              <path d="M 70,82 L 70,110" stroke="#7A8090" strokeWidth="10" />
              <path d="M 64,82 L 64,110" stroke="#241C16" strokeWidth="2" />
              <path d="M 76,82 L 76,110" stroke="#241C16" strokeWidth="2" />

              {/* Outer shirt boundary line to show the yellow neck line */}
              <path d="M 16,86 Q 48,77 84,86" stroke="#241C16" strokeWidth="4.5" fill="none" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-[#241c16] m-0 leading-tight">
              {t.title}
            </h1>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#241c16]/70 mt-1">
              {t.subtitle}
            </span>
          </div>
        </div>

        <div className="head-right">
          <div className="lang mr-2">
            <span
              onClick={() => setLang("en")}
              className={`px-3 py-1 cursor-pointer transition-all ${lang === "en" ? "on" : "bg-white text-[#241c16]"}`}
            >
              EN
            </span>
            <span
              onClick={() => setLang("zh")}
              className={`px-3 py-1 cursor-pointer transition-all ${lang === "zh" ? "on" : "bg-white text-[#241c16]"}`}
            >
              中
            </span>
          </div>
          <div className="pwr text-[#fff] bg-[#241c16]">
            <span className="dot"></span>
            <span>{t.pwr}</span>
          </div>
        </div>
      </header>

      {/* SEARCH / VIBE INPUT BAR */}
      <div className="vibe-bar card p-5 md:p-6 rounded-2xl mb-6 bg-[#2C6BE6]">
        <div className="label font-black text-lg text-white tracking-wide uppercase flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300 fill-yellow-300" />
          {t.vibeLabel}
        </div>
        <div className="input-row mt-3 flex flex-col sm:flex-row gap-3">
          <input
            id="vibe"
            type="text"
            className="flex-1 min-w-0 bg-white border-3 border-[#241c16] rounded-xl text-[#241c16] font-sans text-lg px-4 py-3 outline-none"
            placeholder={t.placeholder}
            value={vibeInput}
            onChange={(e) => setVibeInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          <div className="flex gap-2">
            <button
              onClick={() => handleSearch()}
              className="btn red flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 font-bold"
            >
              <Search className="w-4 h-4" />
              {t.search}
            </button>
            <button
              onClick={handleShuffle}
              className="btn green flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 font-bold"
            >
              {t.shuffle}
            </button>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="chips mt-4">
          {EXAMPLES.map((ex, idx) => {
            const txt = lang === "zh" ? ex.zh : ex.en;
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setVibeInput(txt);
                  handleSearch(txt);
                }}
                className="chip bg-white cursor-pointer px-4 py-1.5 rounded-full border-2 border-[#241c16] text-[#241c16] font-bold text-xs shadow-[2px_2px_0_rgba(36,28,22,1)]"
              >
                “{txt}”
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* DUAL COZINESS PANEL GRID */}
      <div className="grid">
        {/* LEFT PANEL: NOW PLAYING DETAIL */}
        <div className="panel card p-5 md:p-6 relative flex flex-col justify-between">
          <div>
            <h2 className="font-extrabold text-[#241c16] text-xl border-b-2 border-[#241c16]/10 pb-2 mb-4 flex items-center gap-2">
              <span className="text-[#2C6BE6]">♫</span> {t.nowHead}
            </h2>
            <div className="now flex items-start gap-4 md:gap-5">
              <div className="np-ic flex-shrink-0 text-3xl font-bold p-2">
                {currentItem?.icon || "🎧"}
              </div>
              <div className="now-info flex-1 min-w-0">
                <p className="mname font-black text-2xl text-[#241c16] tracking-tight leading-tight select-none">
                  {lang === "zh" ? currentItem?.title_zh : currentItem?.title}
                </p>
                <div className="mtag bg-[#2C6BE6] border-2 border-[#241c16] rounded-full text-white text-xs font-bold px-3 py-1 inline-flex items-center gap-1.5 mt-2 shadow-[2px_2px_0_rgba(36,28,22,1)]">
                  <Music className="w-3.5 h-3.5" />
                  <span>
                    {lang === "zh" ? "風格 · " : "mood · "}
                    {currentItem?.title}
                  </span>
                </div>
                <p className="mvibe text-sm md:text-base text-[#241c16]/90 font-medium leading-relaxed mt-3">
                  {lang === "zh" ? currentItem?.vibe_zh : currentItem?.vibe}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            {/* Dynamic visual similarity matching gauge */}
            <div className="meter-wrap">
              <div className="meter-label flex justify-between font-bold text-sm text-[#241c16]">
                <span>{t.moodMatch}</span>
                <span className="pct font-black text-red-500 text-lg">
                  {lastQuery ? `${matchPct}%` : `—`}
                </span>
              </div>
              <div className="meter bg-white border-3 border-[#241c16] h-5 rounded-full overflow-hidden mt-1 shadow-[2px_2px_0_rgba(36,28,22,1)]">
                <div
                  className="meter-fill h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${lastQuery ? matchPct : 0}%`,
                    background: "linear-gradient(90deg, var(--green), var(--yellow), var(--red))",
                  }}
                ></div>
              </div>
            </div>

            {/* Jukebox Playback keys */}
            <div className="transport mt-5 flex gap-2">
              <button onClick={handlePrev} className="btn blue flex-1 py-3 text-sm flex items-center justify-center gap-2">
                <SkipBack className="w-4 h-4" />
                {t.prev}
              </button>
              <button
                onClick={togglePlayerPlayback}
                className="btn yellow flex-1 py-3 text-sm flex items-center justify-center gap-2 font-black border-3 border-[#241c16] text-[#241c16]"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                {isPlaying ? t.pause : t.play}
              </button>
              <button onClick={handleNext} className="btn blue flex-1 py-3 text-sm flex items-center justify-center gap-2">
                {t.next}
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: RETRO TURNTABLE & SPINNING VINYL */}
        <div className="panel card p-5 md:p-6 text-center">
          <h2 className="text-[#241c16] font-extrabold text-xl text-left border-b-2 border-[#241c16]/10 pb-2 mb-4 flex items-center gap-2">
            <span>💿</span> {t.discHead}
          </h2>

          <div className="turntable mt-8 relative select-none">
            {/* Animating physical tonearm moving to the vinyl on play status */}
            <div className={`tonearm ${isPlaying ? "playing" : ""}`}></div>

            <div
              onClick={togglePlayerPlayback}
              className={`disc ${isPlaying ? "playing" : ""}`}
              style={{ animationDuration: "5s" }}
              title={t.tapPlay}
            >
              {currentItem?.ytId && (
                <img
                  key={currentItem.ytId}
                  src={`https://img.youtube.com/vi/${currentItem.ytId}/hqdefault.jpg`}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="rounded-full w-full h-full object-cover select-none pointer-events-none absolute inset-0 z-0"
                  style={{ transform: "scale(1.45)" }}
                />
              )}
              
              {/* Retro vinyl grooves overlay & center spindle hole */}
              <div className="grooves pointer-events-none z-10"></div>
              <div className="hole pointer-events-none z-20"></div>

              {/* Native YouTube player div placeholder. YT API replaces this with an iframe.
                  It is styled to be completely transparent but captures pointer clicks directly if needed */}
              <div
                id="player"
                className="absolute inset-0 w-full h-full opacity-[0.02] pointer-events-auto z-30 overflow-hidden"
                style={{ borderRadius: "50%", transform: "translateZ(0)" }}
              />
            </div>
          </div>

          <div className="disc-cap mt-4 font-bold text-sm text-[#6b5c4d] truncate max-w-[250px] mx-auto min-h-[20px]">
            {isPlaying ? `♫ ${lang === "zh" ? currentItem?.title_zh : currentItem?.title}` : t.tapPlay}
          </div>

          {/* Simple clean external reference link beneath the turntable */}
          <div className="fallback mt-3">
            <a
              href={`https://www.youtube.com/watch?v=${currentItem?.ytId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#6b5c4d]/80 underline hover:text-[#2c6be6] transition-all font-bold"
            >
              {lang === "zh" ? "在 YouTube 開啟 ↗" : "Open in YouTube ↗"}
            </a>
          </div>
        </div>
      </div>

      {/* NOTE BOARD SECTION (STICKY NOTES CARD) */}
      <div className="panel card notes-row p-5 md:p-6 mb-8 mt-6">
        <h2 className="text-[#241c16] font-extrabold text-xl border-b-2 border-[#241c16]/10 pb-2 mb-1 flex items-center gap-2">
          <span>📌</span> {t.notesHead}
        </h2>
        <div className="notes-cap text-xs font-bold text-[#6b5c4d]/80 uppercase tracking-widest leading-relaxed">
          {t.notesCap}
        </div>

        <div className="note-input mt-4 flex gap-2">
          <input
            id="noteText"
            type="text"
            maxLength={80}
            className="flex-1 min-w-0 bg-white border-3 border-[#241c16] rounded-xl text-lg px-4 py-2.5 outline-none shadow-[2px_2px_0_rgba(36,28,22,1)] placeholder-[#6b5c4d]/50"
            placeholder={t.notesPlaceholder}
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddNote();
            }}
          />
          <button
            onClick={handleAddNote}
            className="btn yellow font-bold border-3 border-[#241c16] px-5 py-2.5 flex items-center justify-center gap-1.5 shadow-[2px_2px_0_rgba(36,28,22,1)]"
          >
            <Send className="w-4 h-4 ml-0.5" />
            {t.notesAdd}
          </button>
        </div>

        {/* Board holding physical stickies */}
        <div className="board mt-6 flex flex-wrap gap-5 min-h-[140px] items-start">
          <AnimatePresence initial={false}>
            {/* 1. Permanent Seed stickers */}
            {activeSeedNotes.map((seed, idx) => (
              <motion.div
                key={`seed-${idx}-${lang}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ "--rot": seed.rot } as React.CSSProperties}
                className={`note ${seed.color} relative select-none hover:shadow-lg transition-all`}
              >
                <span className="pin"></span>
                <div className="note-txt text-lg break-words leading-snug font-hand text-[#241c16]">
                  {seed.text}
                </div>
              </motion.div>
            ))}

            {/* 2. Custom User-created deleteable notes list */}
            {notes.map((n, i) => (
              <motion.div
                key={n.id || `user-note-${i}`}
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ "--rot": n.rot } as React.CSSProperties}
                className={`note ${n.color} relative hover:shadow-lg transition-all`}
              >
                <span className="pin"></span>
                <button
                  onClick={() => handleDeleteNote(i)}
                  className="note-del flex items-center justify-center w-5 h-5 rounded-full hover:bg-neutral-800/10 cursor-pointer"
                  title="Remove note"
                >
                  ×
                </button>
                <div className="note-txt text-lg break-words leading-snug font-hand text-[#241c16]">
                  {n.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* FOOTER & CREDITS */}
      <footer className="mt-8 flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a className="pilllink gift flex items-center gap-1.5" href="#" onClick={(e) => e.preventDefault()}>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>made for @gdan_pudding ♡</span>
          </a>
          <a
            className="pilllink music flex items-center gap-1.5"
            href="https://www.youtube.com/@grgr_playlist"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Music className="w-3.5 h-3.5 text-slate-800" />
            <span>music by grgr_playlist</span>
          </a>
        </div>
        <div id="hint" className="text-xs text-[#6b5c4d] font-bold text-center tracking-wide leading-relaxed max-w-xl">
          {t.hint}
        </div>
      </footer>

      {/* Embedded native player is inside the vinyl above */}
    </div>
  );
}
