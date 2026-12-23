import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

export const Aciklama = ({baslik, adimlar, kod}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  const metin = kod.join("\n");
  const yazilan = Math.floor(interpolate(f, [40, 40 + metin.length * 1.5], [0, metin.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const baslikGiris = spring({frame: f, fps});
  return (
    <AbsoluteFill style={{background: "linear-gradient(135deg,#1d2559,#141937)", color: "#eef1fb", fontFamily: "Segoe UI, Arial, sans-serif", padding: 70}}>
      <div style={{fontSize: 60, fontWeight: 800, color: "#ffbc2b", opacity: baslikGiris, transform: `translateY(${(1 - baslikGiris) * -30}px)`}}>{baslik}</div>
      <div style={{display: "flex", gap: 50, marginTop: 50}}>
        <div style={{flex: 1}}>
          {adimlar.map((a, i) => {
            const g = spring({frame: f - (50 + i * 60), fps});
            return <div key={i} style={{fontSize: 34, marginBottom: 28, opacity: g, transform: `translateX(${(1 - g) * 60}px)`}}>
              <b style={{color: "#ffbc2b"}}>{i + 1}. </b>{a}</div>;
          })}
        </div>
        <pre style={{flex: 1, alignSelf: "flex-start", background: "#0c1028", padding: 30, borderRadius: 20, fontSize: 30, lineHeight: 1.5, margin: 0, minHeight: 200}}>{metin.slice(0, yazilan)}</pre>
      </div>
    </AbsoluteFill>
  );
};
