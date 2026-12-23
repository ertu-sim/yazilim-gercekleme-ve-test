import React from "react";
import {Composition} from "remotion";
import {Aciklama} from "./Aciklama.jsx";
import {VIDEOLAR} from "./videolar.mjs";

export const Root = () => VIDEOLAR.map(v => (
  <Composition key={v.id} id={v.id} component={Aciklama} width={1280} height={720} fps={30}
    durationInFrames={120 + v.adimlar.length * 60} defaultProps={v} />
));
