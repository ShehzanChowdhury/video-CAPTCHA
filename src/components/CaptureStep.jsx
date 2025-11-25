import { useState } from "react";
import VideoPreview from "./VideoPreview";
import PrimaryButton from "./ui/PrimaryButton";
import { captureFrame } from "../utils/captureFrame";
import { createChallenge } from "../utils/challengeFactory";
import { GRID_SIZE } from "../constants";

export default function CaptureStep({
  stageHeight,
  videoRef,
  targetPosition,
  targetSize,
  isLocked,
  canContinue,
  lockTarget,
  stopStream,
  onCaptureComplete,
}) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleContinue = () => {
    if (!canContinue || !videoRef.current || isProcessing) return;

    setIsProcessing(true);
    const lockedPosition = lockTarget();
    const snapshot = captureFrame(videoRef.current);
    const nextChallenge = createChallenge({ gridSize: GRID_SIZE });
    stopStream();
    setIsProcessing(false);

    onCaptureComplete({
      snapshot,
      lockedPosition,
      challenge: nextChallenge,
    });
  };

  return (
    <>
      <div className="w-full" style={{ height: stageHeight }}>
        <VideoPreview
          videoRef={videoRef}
          targetPosition={targetPosition}
          targetSize={targetSize}
          isLocked={isLocked}
          style={{ height: "100%" }}
          className="h-full"
        />
      </div>

      <div className="flex justify-center items-center gap-4">
        <PrimaryButton
          disabled={!canContinue}
          onClick={handleContinue}
          isLoading={isProcessing}
        >
          Continue
        </PrimaryButton>
      </div>
    </>
  );
}
