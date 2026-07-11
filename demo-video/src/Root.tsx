import "./index.css";
import { MyComposition } from "./Composition";
import { TennisComposition } from "./Tennis";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <TennisComposition />
    </>
  );
};
