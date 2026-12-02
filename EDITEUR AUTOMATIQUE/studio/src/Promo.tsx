import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { INTRO, OUTRO, PromoProps, Scene, SousTitre } from "./types";

const POLICE = '"Segoe UI", Inter, "Helvetica Neue", Arial, sans-serif';
const FONDU = 12; // images

/** Assombrit une couleur #RRGGBB pour les dégradés. */
const assombrir = (hex: string, facteur = 0.45) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const c = (decalage: number) => Math.round(((n >> decalage) & 255) * (1 - facteur));
  return `rgb(${c(16)}, ${c(8)}, ${c(0)})`;
};

const fondDegrade = (couleur: string) =>
  `linear-gradient(160deg, ${couleur} 0%, ${assombrir(couleur)} 100%)`;

const Fondu: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, FONDU], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Logo: React.FC<{ logo?: string; couleur: string; taille: number; echelle: number }> = ({
  logo,
  couleur,
  taille,
  echelle,
}) => {
  if (logo) {
    return (
      <Img
        src={staticFile(logo)}
        style={{ width: taille, height: taille, objectFit: "contain", transform: `scale(${echelle})` }}
      />
    );
  }
  const barre = { position: "absolute" as const, background: couleur, borderRadius: taille * 0.04 };
  return (
    <div
      style={{
        width: taille,
        height: taille,
        borderRadius: "50%",
        background: "white",
        position: "relative",
        transform: `scale(${echelle})`,
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
      }}
    >
      <div style={{ ...barre, left: "40%", top: "22%", width: "20%", height: "56%" }} />
      <div style={{ ...barre, top: "40%", left: "22%", height: "20%", width: "56%" }} />
    </div>
  );
};

const Intro: React.FC<PromoProps> = ({ couleur, logo, titre, sousTitre }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = spring({ frame, fps, config: { damping: 200 } });
  const texte = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill
      style={{
        background: fondDegrade(couleur),
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: 90,
        gap: 50,
      }}
    >
      <Logo logo={logo} couleur={couleur} taille={300} echelle={entree} />
      <div style={{ opacity: texte, transform: `translateY(${(1 - texte) * 40}px)` }}>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1.05 }}>{titre}</div>
        {sousTitre && <div style={{ fontSize: 56, marginTop: 24, opacity: 0.9 }}>{sousTitre}</div>}
      </div>
    </AbsoluteFill>
  );
};

const VIDEO = /\.(mp4|mov|m4v|webm|mkv)$/i;

const SceneVue: React.FC<{ scene: Scene; couleur: string }> = ({ scene, couleur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = Math.round(scene.duree * fps);
  const zoom = interpolate(frame, [0, total], [1, 1.08]);
  const texte = spring({ frame: frame - 6, fps, config: { damping: 200 } });

  let fond: React.ReactNode = <AbsoluteFill style={{ background: fondDegrade(couleur) }} />;
  if (scene.media && VIDEO.test(scene.media)) {
    fond = (
      <OffthreadVideo
        src={staticFile(scene.media)}
        trimBefore={Math.round((scene.debutClip ?? 0) * fps)}
        muted={!scene.son}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  } else if (scene.media) {
    fond = (
      <Img
        src={staticFile(scene.media)}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }}
      />
    );
  }

  return (
    <AbsoluteFill>
      {fond}
      {scene.media && (
        <AbsoluteFill
          style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 35%)" }}
        />
      )}
      {scene.texte && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 230, paddingLeft: 70, paddingRight: 70 }}>
          <div
            style={{
              background: couleur,
              color: "white",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.15,
              textAlign: "center",
              padding: "28px 44px",
              borderRadius: 28,
              boxShadow: "0 16px 50px rgba(0,0,0,0.3)",
              opacity: texte,
              transform: `translateY(${(1 - texte) * -40}px)`,
            }}
          >
            {scene.texte}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

const Outro: React.FC<PromoProps> = ({ couleur, logo, nomHopital, whatsapp, appelAction }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = spring({ frame, fps, config: { damping: 200 } });
  const numero = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill
      style={{
        background: fondDegrade(couleur),
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        padding: 80,
        gap: 56,
      }}
    >
      <Logo logo={logo} couleur={couleur} taille={240} echelle={entree} />
      <div style={{ fontSize: 66, fontWeight: 700, opacity: entree }}>
        {appelAction ?? "Contactez-nous sur WhatsApp"}
      </div>
      <div
        style={{
          background: "white",
          color: couleur,
          borderRadius: 999,
          padding: "30px 60px",
          transform: `scale(${numero})`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 600, letterSpacing: 2, opacity: 0.75 }}>WHATSAPP</div>
        <div
          style={{
            // Réduit la taille pour que les numéros longs tiennent dans l'écran.
            fontSize: Math.min(84, 860 / (0.75 * Math.max(whatsapp.length, 1))),
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          {whatsapp}
        </div>
      </div>
      <div style={{ fontSize: 48, opacity: 0.9 * entree }}>{nomHopital}</div>
    </AbsoluteFill>
  );
};

const SousTitres: React.FC<{ items: SousTitre[] }> = ({ items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const actif = items.find((s) => t >= s.debut && t < s.fin);
  if (!actif) return null;
  // Placés au-dessus du bas de l'écran, où Facebook affiche ses boutons.
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 400 }}>
      <div
        style={{
          maxWidth: 940,
          fontSize: 62,
          fontWeight: 700,
          lineHeight: 1.2,
          textAlign: "center",
          color: "white",
          background: "rgba(0,0,0,0.6)",
          padding: "18px 32px",
          borderRadius: 20,
        }}
      >
        {actif.texte}
      </div>
    </AbsoluteFill>
  );
};

export const Promo: React.FC<PromoProps> = (props) => {
  const { fps, durationInFrames } = useVideoConfig();
  const v = props.volumeMusique ?? 0.35;
  let debut = INTRO * fps;

  return (
    <AbsoluteFill style={{ backgroundColor: props.couleur, fontFamily: POLICE }}>
      <Sequence durationInFrames={INTRO * fps}>
        <Intro {...props} />
      </Sequence>
      {props.scenes.map((scene, i) => {
        const from = debut;
        const duree = Math.round(scene.duree * fps);
        debut += duree;
        return (
          <Sequence key={i} from={from} durationInFrames={duree}>
            <Fondu>
              <SceneVue scene={scene} couleur={props.couleur} />
            </Fondu>
          </Sequence>
        );
      })}
      <Sequence from={debut} durationInFrames={OUTRO * fps}>
        <Fondu>
          <Outro {...props} />
        </Fondu>
      </Sequence>
      {props.sousTitres && <SousTitres items={props.sousTitres} />}
      {props.musique && (
        <Audio
          src={staticFile(props.musique)}
          volume={(f) =>
            interpolate(f, [0, fps, durationInFrames - 1.5 * fps, durationInFrames], [0, v, v, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}
    </AbsoluteFill>
  );
};
