import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { Promo } from "./Promo";
import { INTRO, OUTRO, PromoProps } from "./types";
import demo from "../videos/demo.json";

const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<PromoProps> = ({ props }) => {
  const secondes = INTRO + props.scenes.reduce((t, s) => t + s.duree, 0) + OUTRO;
  return { durationInFrames: Math.round(secondes * FPS) };
};

// Remotion complète les réglages d'une vidéo avec ces valeurs par défaut.
// Elles restent donc vides : une vidéo ne doit jamais hériter du texte de la démo.
const VIDE: PromoProps = {
  couleur: "#1F5FAE",
  nomHopital: "",
  titre: "",
  scenes: [],
  whatsapp: "",
};

const reglages = { component: Promo, width: 1080, height: 1920, fps: FPS, durationInFrames: FPS * 30, calculateMetadata };

export const RemotionRoot: React.FC = () => (
  <>
    {/* Pour les vraies vidéos : --props=videos/<nom>.json */}
    <Composition id="Promo" {...reglages} defaultProps={VIDE} />
    {/* Démo visible dans l'aperçu, avec des textes d'exemple. */}
    <Composition id="Demo" {...reglages} defaultProps={demo as PromoProps} />
  </>
);
