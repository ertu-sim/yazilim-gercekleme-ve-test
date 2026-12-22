"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GAMES, day, load } from "@/lib/core";

export default function Home() {
  const [offset, setOffset] = useState([0, 1, 2]);
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    const d = new Date().getDate();
    setOffset([d, d + 1, d + 2]);
    setDone(load().filter((r) => day(new Date(r.at)) === day(new Date())).map((r) => r.game));
  }, []);
  // Günlük listedeki oyunu, listede olmayan sıradaki oyunla değiştirir
  const swap = (i: number) => {
    const used = offset.map((o) => o % GAMES.length);
    let n = offset[i] + 1;
    while (used.includes(n % GAMES.length)) n++;
    setOffset(offset.map((o, j) => (j === i ? n : o)));
  };
  return (
    <main>
      <h1>Bugün üç kısa egzersiz</h1>
      <p className="lead">Hesap yok, ödeme yok, kilitli oyun yok. Sonuçların yalnızca bu cihazda kalır.</p>
      <ol className="path">
        {offset.map((o, i) => {
          const g = GAMES[o % GAMES.length];
          return (
            <li key={g.slug} className={done.includes(g.slug) ? "ok" : ""}>
              <Link href={`/oyunlar/${g.slug}`}>{g.name}</Link>
              <small>{g.area}{done.includes(g.slug) ? ", tamamlandı" : ""}</small>
              <button onClick={() => swap(i)}>Değiştir</button>
            </li>
          );
        })}
      </ol>
      <h2>Tüm oyunlar</h2>
      <div className="row">{GAMES.map((g) => <Link className="btn" key={g.slug} href={`/oyunlar/${g.slug}`}>{g.name}</Link>)}</div>
    </main>
  );
}
