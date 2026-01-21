import { Composition } from "remotion";
import { AgentSafetyVideo } from "./AgentSafetyVideo";

// Calculate total duration:
// Hero: 210 frames
// Transition: 30 frames (overlaps)
// Problem: 300 frames
// Transition: 30 frames (overlaps)
// Solution: 300 frames
// Transition: 30 frames (overlaps)
// Terminal: 480 frames
// Transition: 30 frames (overlaps)
// CTA: 240 frames
// Total: 210 + 300 + 300 + 480 + 240 - (4 * 30) = 1530 - 120 = 1410 frames
// ~47 seconds at 30fps

export const RemotionRoot = () => {
  return (
    <Composition
      id="AgentSafetyCheck"
      component={AgentSafetyVideo}
      durationInFrames={1410}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
