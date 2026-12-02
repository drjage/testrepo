import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";

/** Change these three lines once the brand details are decided. */
export const BRAND = {
  name: "[Brand name]",
  whatsapp: "[WhatsApp number]",
  instagram: "@[instagram]",
};

const C = {
  cream: "#EFECE4", // matches the studio images' background
  plum: "#3E2346",
  gold: "#B8924A",
  lilac: "#E9E1F0",
  rose: "#F3E3E8",
};
const SERIF = '"Playfair Display", Georgia, serif';
const SANS = 'Inter, "Segoe UI", Arial, sans-serif';

loadFont({
  family: "Playfair Display",
  url: staticFile("fonts/playfair-display-latin-600-normal.woff2"),
  weight: "600",
});
loadFont({
  family: "Playfair Display",
  url: staticFile("fonts/playfair-display-latin-400-italic.woff2"),
  weight: "400",
  style: "italic",
});

type Photo = { src: string; w: number; h: number };
// Studio images: each shows one bag from three angles on a cream background.
const CLUTCH: Photo = { src: "studio-clutch.jpg", w: 1536, h: 2752 };
const FRAME_BAG: Photo = { src: "studio-frame-bag.jpg", w: 1536, h: 2752 };

/** Where each view sits in the studio images (fractions of width and height). */
type Point = readonly [number, number];
const VIEW = {
  clutchWhole: [0.5, 0.5],
  clutchFront: [0.74, 0.54],
  clutchSide: [0.25, 0.53],
  clutchLying: [0.77, 0.23],
  clutchLock: [0.733, 0.535],
  bagWhole: [0.5, 0.5],
  bagFront: [0.74, 0.62],
  bagSide: [0.26, 0.58],
  bagLying: [0.71, 0.26],
  bagKissLock: [0.765, 0.565],
} as const satisfies Record<string, Point>;

const FADE = 10; // crossfade between scenes, in frames
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = ([a, b]: [number, number], t: number) => a + (b - a) * t;

/** Shows a photo inside a box, centred on a point (fractions of the photo). Never shows empty edges. */
const PhotoAt: React.FC<{ photo: Photo; boxW: number; boxH: number; fx: number; fy: number; z: number }> = ({
  photo,
  boxW,
  boxH,
  fx,
  fy,
  z,
}) => {
  const a = photo.w / photo.h;
  const baseH = Math.max(boxH, boxW / a);
  const W = baseH * a * z;
  const H = baseH * z;
  const left = Math.min(0, Math.max(boxW - W, boxW / 2 - fx * W));
  const top = Math.min(0, Math.max(boxH - H, boxH / 2 - fy * H));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Img src={staticFile(photo.src)} style={{ position: "absolute", left, top, width: W, height: H }} />
    </div>
  );
};

/** Slow zoom and pan from one point to another over the scene. */
const Focus: React.FC<{
  photo: Photo;
  boxW: number;
  boxH: number;
  fx: [number, number];
  fy: [number, number];
  zoom: [number, number];
  dur: number;
}> = ({ photo, boxW, boxH, fx, fy, zoom, dur }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.ease) });
  return <PhotoAt photo={photo} boxW={boxW} boxH={boxH} fx={lerp(fx, t)} fy={lerp(fy, t)} z={lerp(zoom, t)} />;
};

/** Arch-shaped photo frame with an offset gold outline. */
const Arch: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => {
  const radius = `${w / 2}px ${w / 2}px 28px 28px`;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "translate(22px, 22px)",
          border: `3px solid ${C.gold}`,
          borderRadius: radius,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          overflow: "hidden",
          boxShadow: "0 30px 80px rgba(62,35,70,0.28)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [0, FADE], [0, 1], clamp) }}>{children}</AbsoluteFill>;
};

const useSpring = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useSpring(0);
  const b = useSpring(14);
  const line = interpolate(frame, [8, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: C.cream, justifyContent: "center", alignItems: "center", gap: 36 }}>
      <div style={{ fontFamily: SANS, fontSize: 30, letterSpacing: 14, color: C.gold, opacity: b }}>
        CROCHET BAGS
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 118,
          color: C.plum,
          opacity: a,
          transform: `translateY(${(1 - a) * 30}px)`,
        }}
      >
        {BRAND.name}
      </div>
      <div style={{ width: 380 * line, height: 3, background: C.gold }} />
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 54, color: C.plum, opacity: b }}>
        the first collection
      </div>
    </AbsoluteFill>
  );
};

type CameraKey = { at: number; view: Point; z: number };

/** A camera move across a studio image: whole shot, then each view in turn. */
const Showcase: React.FC<{ photo: Photo; keys: CameraKey[]; name: string; details: string }> = ({
  photo,
  keys,
  name,
  details,
}) => {
  const frame = useCurrentFrame();
  const at = keys.map((k) => k.at);
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const fx = interpolate(frame, at, keys.map((k) => k.view[0]), ease);
  const fy = interpolate(frame, at, keys.map((k) => k.view[1]), ease);
  const z = interpolate(frame, at, keys.map((k) => k.z), ease);
  const text = useSpring(14);
  const sub = useSpring(22);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <PhotoAt photo={photo} boxW={1080} boxH={1920} fx={fx} fy={fy} z={z} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(to top, ${C.cream} 0%, ${C.cream} 17%, rgba(239,236,228,0) 36%)`,
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 340 }}>
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 92,
            color: C.plum,
            opacity: text,
            transform: `translateY(${(1 - text) * 30}px)`,
          }}
        >
          {name}
        </div>
        <div style={{ marginTop: 14, fontFamily: SANS, fontSize: 30, letterSpacing: 5, color: C.plum, opacity: 0.75 * sub }}>
          {details.toUpperCase()}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Detail: React.FC<{
  photo: Photo;
  fx: [number, number];
  fy: [number, number];
  zoom: [number, number];
  label: string;
  dur: number;
}> = ({ photo, fx, fy, zoom, label, dur }) => {
  const chip = useSpring(8);
  return (
    <AbsoluteFill style={{ background: C.plum }}>
      <Focus photo={photo} boxW={1080} boxH={1920} fx={fx} fy={fy} zoom={zoom} dur={dur} />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(30,15,35,0.45) 100%)" }}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          bottom: 360,
          background: C.cream,
          color: C.plum,
          padding: "22px 40px",
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          gap: 22,
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 52,
          boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
          opacity: chip,
          transform: `translateX(${(1 - chip) * -120}px)`,
        }}
      >
        <span style={{ width: 40, height: 3, background: C.gold }} />
        {label}
      </div>
    </AbsoluteFill>
  );
};

const Duo: React.FC<{ dur: number }> = ({ dur }) => {
  const left = useSpring(0);
  const right = useSpring(8);
  const text = useSpring(16);
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: "center", paddingTop: 440 }}>
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 74,
          color: C.plum,
          opacity: text,
          marginBottom: 90,
        }}
      >
        Choose your style
      </div>
      <div style={{ display: "flex", gap: 70 }}>
        <div style={{ opacity: left, transform: `translateX(${(1 - left) * -400}px)` }}>
          <Arch w={430} h={600}>
            <Focus photo={CLUTCH} boxW={430} boxH={600} fx={[0.74, 0.74]} fy={[0.54, 0.54]} zoom={[1.9, 2.0]} dur={dur} />
          </Arch>
        </div>
        <div style={{ opacity: right, transform: `translateX(${(1 - right) * 400}px)` }}>
          <Arch w={430} h={600}>
            <Focus photo={FRAME_BAG} boxW={430} boxH={600} fx={[0.74, 0.74]} fy={[0.61, 0.61]} zoom={[1.85, 1.95]} dur={dur} />
          </Arch>
        </div>
      </div>
      <div style={{ display: "flex", gap: 70, marginTop: 70, opacity: text }}>
        {["The Clutch", "The Frame Bag"].map((n) => (
          <div key={n} style={{ width: 430, textAlign: "center", fontFamily: SERIF, fontWeight: 600, fontSize: 52, color: C.plum }}>
            {n}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useSpring(0);
  const pill = useSpring(14, 14);
  const line = interpolate(frame, [6, 36], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: C.cream, justifyContent: "center", alignItems: "center", gap: 40 }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 110, color: C.plum, opacity: a }}>{BRAND.name}</div>
      <div style={{ width: 380 * line, height: 3, background: C.gold }} />
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 60, color: C.plum, opacity: a }}>
        Order on WhatsApp
      </div>
      <div
        style={{
          background: C.plum,
          color: C.cream,
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 62,
          padding: "28px 60px",
          borderRadius: 999,
          transform: `scale(${pill})`,
        }}
      >
        {BRAND.whatsapp}
      </div>
      <div style={{ fontFamily: SANS, fontSize: 38, letterSpacing: 3, color: C.gold, opacity: a }}>{BRAND.instagram}</div>
    </AbsoluteFill>
  );
};

type Shot = { len: number; render: (dur: number) => React.ReactNode };

const SHOTS: Shot[] = [
  { len: 75, render: () => <Title /> },
  {
    len: 180,
    render: () => (
      <Showcase
        photo={CLUTCH}
        name="The Clutch"
        details="Purple & cream · gold turn-lock"
        keys={[
          { at: 0, view: VIEW.clutchWhole, z: 1 },
          { at: 20, view: VIEW.clutchWhole, z: 1.02 },
          { at: 50, view: VIEW.clutchFront, z: 1.7 },
          { at: 65, view: VIEW.clutchFront, z: 1.75 },
          { at: 95, view: VIEW.clutchSide, z: 1.7 },
          { at: 110, view: VIEW.clutchSide, z: 1.75 },
          { at: 140, view: VIEW.clutchLying, z: 1.8 },
          { at: 155, view: VIEW.clutchLying, z: 1.85 },
          { at: 190, view: VIEW.clutchWhole, z: 1 },
        ]}
      />
    ),
  },
  {
    len: 75,
    render: (d) => (
      <Detail photo={CLUTCH} fx={[0.733, 0.733]} fy={[0.53, 0.54]} zoom={[2.2, 2.35]} label="Gold turn-lock" dur={d} />
    ),
  },
  {
    len: 180,
    render: () => (
      <Showcase
        photo={FRAME_BAG}
        name="The Frame Bag"
        details="Metallic rose & gold · kiss-lock"
        keys={[
          { at: 0, view: VIEW.bagWhole, z: 1 },
          { at: 20, view: VIEW.bagWhole, z: 1.02 },
          { at: 50, view: VIEW.bagFront, z: 1.65 },
          { at: 65, view: VIEW.bagFront, z: 1.7 },
          { at: 95, view: VIEW.bagSide, z: 1.65 },
          { at: 110, view: VIEW.bagSide, z: 1.7 },
          { at: 140, view: VIEW.bagLying, z: 1.75 },
          { at: 155, view: VIEW.bagLying, z: 1.8 },
          { at: 190, view: VIEW.bagWhole, z: 1 },
        ]}
      />
    ),
  },
  {
    len: 75,
    render: (d) => (
      <Detail photo={FRAME_BAG} fx={[0.765, 0.765]} fy={[0.56, 0.57]} zoom={[2.2, 2.35]} label="Kiss-lock frame" dur={d} />
    ),
  },
  { len: 105, render: (d) => <Duo dur={d} /> },
  { len: 105, render: () => <End /> },
];

export const REEL_FRAMES = SHOTS.reduce((t, s) => t + s.len, 0);

export const Reel: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      {SHOTS.map((shot, i) => {
        const from = start;
        start += shot.len;
        const last = i === SHOTS.length - 1;
        const dur = shot.len + (last ? 0 : FADE);
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            {i === 0 ? shot.render(dur) : <FadeIn>{shot.render(dur)}</FadeIn>}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
