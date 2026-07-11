import {
  AbsoluteFill,
  Composition,
  Easing,
  Interactive,
  Sequence,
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
  bgTop: "#0f0c29",
  bgBottom: "#302b63",
  accent: "#7f5af0",
  accentSoft: "#2cb67d",
  text: "#fffffe",
  textDim: "#a7a9be",
};

export const MyComposition = () => {
  return (
    <Composition
      id="Demo"
      component={DemoVideo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

const Background = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.bgTop} 0%, ${COLORS.bgBottom} 100%)`,
      }}
    >
      <Interactive.Div
        name="Purple glow"
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: COLORS.accent,
          filter: "blur(200px)",
          opacity: 0.35,
          left: -300,
          top: interpolate(frame, [0, 300], [200, 700]),
        }}
      />
      <Interactive.Div
        name="Green glow"
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: COLORS.accentSoft,
          filter: "blur(200px)",
          opacity: 0.25,
          right: -250,
          top: interpolate(frame, [0, 300], [1300, 800]),
        }}
      />
    </AbsoluteFill>
  );
};

const Scene1 = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 40,
        padding: 80,
        opacity: interpolate(frame, [80, 100], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Interactive.Div
        name="Wave emoji"
        style={{
          fontSize: 140,
          scale: String(
            interpolate(frame, [0, 25], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
          ),
        }}
      >
        👋
      </Interactive.Div>
      <Interactive.Div
        name="Hero title"
        style={{
          fontFamily,
          fontSize: 110,
          fontWeight: 800,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.1,
          opacity: interpolate(frame, [10, 35], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0px ${interpolate(frame, [10, 35], [60, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px`,
        }}
      >
        Hello, Remotion
      </Interactive.Div>
      <Interactive.Div
        name="Hero subtitle"
        style={{
          fontFamily,
          fontSize: 48,
          fontWeight: 500,
          color: COLORS.textDim,
          textAlign: "center",
          opacity: interpolate(frame, [25, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        This video is written in React
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Scene2 = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 80,
        padding: 80,
        opacity: interpolate(frame, [0, 15, 85, 105], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Interactive.Div
        name="Spinning square"
        style={{
          width: 260,
          height: 260,
          borderRadius: 60,
          background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentSoft})`,
          rotate: `${interpolate(frame, [0, 105], [0, 180], {
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          })}deg`,
          scale: String(
            interpolate(frame, [0, 25], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
          ),
        }}
      />
      <Interactive.Div
        name="Scene 2 title"
        style={{
          fontFamily,
          fontSize: 90,
          fontWeight: 800,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.15,
          opacity: interpolate(frame, [15, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0px ${interpolate(frame, [15, 40], [50, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px`,
        }}
      >
        Animate anything with code
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Scene3 = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 50,
        padding: 80,
      }}
    >
      <Interactive.Div
        name="CTA title"
        style={{
          fontFamily,
          fontSize: 100,
          fontWeight: 800,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.1,
          scale: String(
            interpolate(frame, [0, 30], [0.6, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.34, 1.56, 0.64, 1),
            }),
          ),
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Ready to create?
      </Interactive.Div>
      <Interactive.Div
        name="CTA pill"
        style={{
          fontFamily,
          fontSize: 44,
          fontWeight: 600,
          color: COLORS.text,
          background: COLORS.accent,
          padding: "28px 64px",
          borderRadius: 999,
          opacity: interpolate(frame, [20, 45], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0px ${interpolate(frame, [20, 45], [40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}px`,
        }}
      >
        Made with Remotion ⚡
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const DemoVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Sequence name="Background">
        <Background />
      </Sequence>
      <Sequence name="Scene 1 – Hello" durationInFrames={100}>
        <Scene1 />
      </Sequence>
      <Sequence name="Scene 2 – Animate" from={100} durationInFrames={105}>
        <Scene2 />
      </Sequence>
      <Sequence name="Scene 3 – CTA" from={205}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};
