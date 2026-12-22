"use client";
import { useEffect, useState } from "react";
import { GAMES, clear, load, streak, type Result } from "@/lib/core";

export default function Progress() {
  const [data, setData] = useState<Result[]>([]);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => setData(load()), []);
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    a.download = "zihinspor-verilerim.json";
    a.click();
  };
  return (
    <main>
      <h1>İlerlemen</h1>
      <p className="lead">Art arda {streak(data)} gün, toplam {data.length} oyun.</p>
      {GAMES.map((g) => {
        const r = data.filter((x) => x.game === g.slug), last = r.slice(-10), best = Math.max(0, ...r.map((x) => x.score));
        return (
          <section key={g.slug}>
            <h2>{g.name}</h2>
            {r.length === 0 ? <p>Henüz sonuç yok. Bir tur oynayınca burada görünür.</p> : (<>
              <p>En iyi puan {best}</p>
              <div className="chart" role="img" aria-label={`Son puanlar: ${last.map((x) => x.score).join(", ")}`}>
                {last.map((x) => <i key={x.at} style={{ height: `${best ? (x.score / best) * 100 : 0}%` }} />)}
              </div>
            </>)}
          </section>
        );
      })}
      <div className="row">
        <button onClick={download}>Verilerimi indir</button>
        <button onClick={() => { if (confirm) { clear(); setData([]); } setConfirm(!confirm); }}>
          {confirm ? "Evet, hepsini sil" : "Verilerimi sil"}
        </button>
      </div>
    </main>
  );
}
