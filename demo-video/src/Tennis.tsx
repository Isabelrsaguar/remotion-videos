import {
  AbsoluteFill,
  Composition,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  staticFile,
} from "remotion";
import { loadFont } from "@remotion/fonts";

const fontFamily = "Inter";

loadFont({
  family: fontFamily,
  url: staticFile("Inter.woff2"),
  weight: "100 900",
});

const COLORS = {
  skyTop: "#8ecae6",
  skyBottom: "#c3e8f0",
  court: "#3a7d44",
  courtLine: "#fefefe",
  skin: "#e8b08a",
  outfit: "#ff5a5f",
  outfitDark: "#e04448",
  hair: "#3b2417",
  racket: "#2b2b2b",
  ball: "#d6f24d",
};

const CONTACT_FRAME = 40;

export const TennisComposition = () => {
  return (
    <Composition
      id="Tennis"
      component={TennisVideo}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

const Court = () => {
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${COLORS.skyTop} 0%, ${COLORS.skyBottom} 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          top: "45%",
          background: COLORS.court,
        }}
      />
      <Interactive.Div
        name="Baseline"
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: "88%",
          height: 8,
          background: COLORS.courtLine,
          borderRadius: 4,
        }}
      />
      <Interactive.Div
        name="Service line"
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: "62%",
          height: 6,
          background: COLORS.courtLine,
          opacity: 0.85,
          borderRadius: 3,
        }}
      />
      <Interactive.Div
        name="Center line"
        style={{
          position: "absolute",
          left: "50%",
          top: "62%",
          bottom: "12%",
          width: 6,
          marginLeft: -3,
          background: COLORS.courtLine,
          opacity: 0.85,
          borderRadius: 3,
        }}
      />
    </AbsoluteFill>
  );
};

const Player = () => {
  const frame = useCurrentFrame();

  const swingAngle = interpolate(
    frame,
    [0, 12, CONTACT_FRAME, 65, 90],
    [-70, -95, 10, 95, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 0, 0.2, 1),
    },
  );

  const torsoRotate = interpolate(
    frame,
    [0, CONTACT_FRAME, 90],
    [-6, 10, 14],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.33, 0, 0.2, 1),
    },
  );

  const hop = interpolate(
    frame,
    [0, 10, CONTACT_FRAME, 55, 90],
    [0, -14, 0, -6, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.45, 0, 0.55, 1),
    },
  );

  return (
    <Interactive.Div
      name="Player"
      style={{
        position: "absolute",
        left: "50%",
        top: "58%",
        width: 340,
        height: 480,
        marginLeft: -170,
        translate: `0px ${hop}px`,
      }}
    >
      {/* Back leg */}
      <Interactive.Div
        name="Back leg"
        style={{
          position: "absolute",
          left: 190,
          top: 300,
          width: 46,
          height: 170,
          borderRadius: 24,
          background: COLORS.skin,
          rotate: "12deg",
          transformOrigin: "50% 0%",
        }}
      />
      {/* Front leg */}
      <Interactive.Div
        name="Front leg"
        style={{
          position: "absolute",
          left: 110,
          top: 300,
          width: 46,
          height: 170,
          borderRadius: 24,
          background: COLORS.skin,
          rotate: "-14deg",
          transformOrigin: "50% 0%",
        }}
      />
      {/* Torso */}
      <Interactive.Div
        name="Torso"
        style={{
          position: "absolute",
          left: 90,
          top: 130,
          width: 160,
          height: 190,
          borderRadius: "70px 70px 40px 40px",
          background: COLORS.outfit,
          rotate: `${torsoRotate}deg`,
          transformOrigin: "50% 100%",
        }}
      />
      {/* Skirt */}
      <Interactive.Div
        name="Skirt"
        style={{
          position: "absolute",
          left: 80,
          top: 270,
          width: 180,
          height: 60,
          borderRadius: "0 0 30px 30px",
          background: COLORS.outfitDark,
          rotate: `${torsoRotate}deg`,
          transformOrigin: "50% 0%",
        }}
      />
      {/* Off-hand arm */}
      <Interactive.Div
        name="Off-hand arm"
        style={{
          position: "absolute",
          left: 60,
          top: 160,
          width: 34,
          height: 110,
          borderRadius: 18,
          background: COLORS.skin,
          rotate: "35deg",
          transformOrigin: "50% 0%",
        }}
      />
      {/* Head */}
      <Interactive.Div
        name="Head"
        style={{
          position: "absolute",
          left: 130,
          top: 40,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: COLORS.skin,
        }}
      />
      {/* Ponytail */}
      <Interactive.Div
        name="Ponytail"
        style={{
          position: "absolute",
          left: 200,
          top: 45,
          width: 36,
          height: 70,
          borderRadius: "40% 60% 60% 40%",
          background: COLORS.hair,
          rotate: `${interpolate(frame, [0, CONTACT_FRAME, 90], [10, -20, 25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}deg`,
          transformOrigin: "20% 10%",
        }}
      />
      {/* Hair top */}
      <Interactive.Div
        name="Hair top"
        style={{
          position: "absolute",
          left: 125,
          top: 32,
          width: 100,
          height: 55,
          borderRadius: "50% 50% 0 0",
          background: COLORS.hair,
        }}
      />

      {/* Racket arm, pivoting at the shoulder */}
      <Interactive.Div
        name="Racket arm"
        style={{
          position: "absolute",
          left: 230,
          top: 165,
          width: 130,
          height: 34,
          rotate: `${swingAngle}deg`,
          transformOrigin: "10% 50%",
        }}
      >
        <Interactive.Div
          name="Forearm"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 90,
            height: 34,
            borderRadius: 18,
            background: COLORS.skin,
          }}
        />
        <Interactive.Div
          name="Racket handle"
          style={{
            position: "absolute",
            left: 85,
            top: 11,
            width: 55,
            height: 12,
            borderRadius: 6,
            background: COLORS.racket,
          }}
        />
        <Interactive.Div
          name="Racket head"
          style={{
            position: "absolute",
            left: 132,
            top: -35,
            width: 92,
            height: 110,
            borderRadius: "50%",
            border: `10px solid ${COLORS.racket}`,
            background: "rgba(255,255,255,0.35)",
          }}
        />
      </Interactive.Div>
    </Interactive.Div>
  );
};

const ballX = (frame: number) =>
  interpolate(frame, [0, CONTACT_FRAME, 90], [780, 545, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });

const ballY = (frame: number) =>
  interpolate(frame, [0, CONTACT_FRAME, 90], [420, 1050, 1620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

const Ball = () => {
  const frame = useCurrentFrame();

  const trail = [18, 12, 6];

  return (
    <>
      {trail.map((offset) => {
        const pastFrame = Math.max(frame - offset, 0);
        return (
          <Interactive.Div
            key={offset}
            name={`Ball trail ${offset}`}
            style={{
              position: "absolute",
              left: ballX(pastFrame),
              top: ballY(pastFrame),
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: COLORS.ball,
              opacity: 0.15,
            }}
          />
        );
      })}
      <Interactive.Div
        name="Ball"
        style={{
          position: "absolute",
          left: ballX(frame),
          top: ballY(frame),
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: COLORS.ball,
          boxShadow: "0 0 0 2px rgba(0,0,0,0.15) inset",
        }}
      />
      <Interactive.Div
        name="Impact flash"
        style={{
          position: "absolute",
          left: ballX(CONTACT_FRAME) - 30,
          top: ballY(CONTACT_FRAME) - 30,
          width: 94,
          height: 94,
          borderRadius: "50%",
          background: "white",
          opacity: interpolate(
            frame,
            [CONTACT_FRAME - 2, CONTACT_FRAME + 2, CONTACT_FRAME + 12],
            [0, 0.85, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        }}
      />
    </>
  );
};

export const TennisVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Court />
      <Player />
      <Ball />
    </AbsoluteFill>
  );
};
