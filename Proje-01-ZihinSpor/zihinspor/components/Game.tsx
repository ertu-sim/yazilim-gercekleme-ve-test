"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GAMES, nextLevel, question, save, type Q } from "@/lib/core";

type Mode = "intro" | "practice" | "play" | "done";

export default function Game({ slug }: { slug: string }) {
  const game = GAMES.find((g) => g.slug === slug)!;
  const memory = slug === "isik";
  const [mode, setMode] = useState<Mode>("intro");
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState(45);
  const [stat, setStat] = useState({ score: 0, right: 0, total: 0, streak: 0, level: 1, lives: 3 });
  const [q, setQ] = useState<Q | null>(null);
  const [round, setRound] = useState(0);
  const [msg, setMsg] = useState("");
  const [seq, setSeq] = useState<number[]>([]);
  const [lit, setLit] = useState(-1);
  const [input, setInput] = useState<number | null>(null); // null: dizi gösteriliyor

  const newSeq = (level: number) => {
    setSeq(Array.from({ length: 2 + level }, () => Math.floor(Math.random() * 9)));
    setInput(null); setRound((r) => r + 1);
  };
  const start = (m: Mode) => {
    setMode(m); setPaused(false); setTime(45); setMsg("");
    setStat({ score: 0, right: 0, total: 0, streak: 0, level: 1, lives: 3 });
    if (memory) newSeq(1);
    else {
      // Eşleştirmede ilk şekil yalnızca ezberlenir
      setQ(question(slug, 1)); setRound((r) => r + 1);
    }
  };
  const [primed, setPrimed] = useState(false);
  useEffect(() => { setPrimed(false); }, [mode]);

  useEffect(() => {
    if (!memory || input !== null || paused || (mode !== "play" && mode !== "practice")) return;
    const timers = seq.flatMap((cell, i) => [
      setTimeout(() => setLit(cell), 700 * i + 500),
      setTimeout(() => setLit(-1), 700 * i + 950),
    ]);
    timers.push(setTimeout(() => setInput(0), 700 * seq.length + 500));
    return () => { timers.forEach(clearTimeout); setLit(-1); };
  }, [round, paused, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (memory || mode !== "play" || paused) return;
    const t = setInterval(() => setTime((v) => Math.max(v - 1, 0)), 1000);
    return () => clearInterval(t);
  }, [mode, paused, memory]);

  const saved = useRef(false);
  const over = mode === "play" && (memory ? stat.lives === 0 : time === 0);
  useEffect(() => {
    if (mode === "play" && !over) saved.current = false;
    if (!over || saved.current) return;
    saved.current = true;
    const ok = save({ game: slug, score: stat.score, accuracy: stat.total ? stat.right / stat.total : 0, at: new Date().toISOString() });
    setMsg(ok ? "" : "Sonuç kaydedilemedi: tarayıcı depolaması kapalı.");
    setMode("done");
  }, [over, mode, slug, stat]);

  const mark = (ok: boolean) => {
    const run = ok ? stat.streak + 1 : 0;
    const level = nextLevel(stat.level, run, ok);
    setStat({ level, streak: run, total: stat.total + 1, right: stat.right + (ok ? 1 : 0),
      score: stat.score + (ok ? 10 * stat.level : 0), lives: stat.lives - (ok || mode === "practice" ? 0 : 1) });
    setMsg(ok ? "Doğru" : "Yanlış");
    return level;
  };
  const pick = useCallback((i: number) => {
    if (!q || paused) return;
    if (slug === "eslesme" && !primed) { setPrimed(true); setQ(question(slug, 1, q.prompt)); return; }
    const level = mark(i === q.answer);
    setQ(question(slug, level, q.prompt)); setRound((r) => r + 1);
  }, [q, paused, primed, stat, mode]); // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (cell: number) => {
    if (input === null || paused) return;
    if (seq[input] !== cell) newSeq(mark(false));
    else if (input + 1 === seq.length) newSeq(mark(true));
    else setInput(input + 1);
  };

  useEffect(() => {
    if (mode !== "play" && mode !== "practice") return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key) - 1;
      if (memory) { if (n >= 0 && n < 9) tap(n); }
      else if (slug === "eslesme" && !primed) { if (n === 0) pick(0); }
      else if (q && n >= 0 && n < Math.min(q.options.length, 9)) pick(n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const running = mode === "play" || mode === "practice";
  const waiting = slug === "eslesme" && !primed;
  return (
    <main>
      <h1>{game.name}</h1>
      {mode === "intro" && (<>
        <p className="lead">{game.how}</p>
        <div className="row">
          <button onClick={() => start("practice")}>Süresiz dene</button>
          <button className="main" onClick={() => start("play")}>Oyunu başlat</button>
        </div>
      </>)}
      {running && (<>
        <div className="bar">
          <span>Puan {stat.score}</span><span>Seviye {stat.level}</span>
          <span>{mode === "practice" ? "Deneme" : memory ? `Hak ${stat.lives}` : `${time} sn`}</span>
        </div>
        <div className="row">
          <button onClick={() => setPaused(!paused)}>{paused ? "Devam et" : "Duraklat"}</button>
          {mode === "practice" && <button className="main" onClick={() => start("play")}>Oyunu başlat</button>}
        </div>
        {paused ? <p className="lead">Oyun duraklatıldı.</p> : memory ? (<>
          <p aria-live="polite">{input === null ? "İzle" : "Sıra sende"}</p>
          <div className="grid">
            {Array.from({ length: 9 }, (_, i) => (
              <button key={i} aria-label={`Kare ${i + 1}`} className={lit === i ? "cell lit" : "cell"} onClick={() => tap(i)}>{lit === i ? "●" : i + 1}</button>
            ))}
          </div>
        </>) : q && (<>
          {q.key && <p className="rule">{q.key}</p>}
          {q.prompt && <div key={round} style={{ color: q.color }} className={slug === "islem" && mode === "play" ? "stage fall" : "stage"}
            onAnimationEnd={() => { const l = mark(false); setQ(question(slug, l)); setRound((r) => r + 1); }}>{q.prompt}</div>}
          <div className={slug === "farkli" ? "grid four" : "row"}>
            {waiting ? <button className="main" onClick={() => pick(0)}>Aklımda, devam</button>
              : q.options.map((o, i) => <button key={i} onClick={() => pick(i)}>{o}</button>)}
          </div>
        </>)}
        <p aria-live="polite">{msg}</p>
      </>)}
      {mode === "done" && (<>
        <p className="stage">{stat.score}</p>
        <p>{stat.total} cevabın {stat.right} tanesi doğru. {msg}</p>
        <div className="row">
          <button className="main" onClick={() => start("play")}>Tekrar oyna</button>
          <Link className="btn" href="/">Antrenmana dön</Link>
        </div>
      </>)}
    </main>
  );
}
