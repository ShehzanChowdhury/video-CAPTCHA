import { useEffect, useState } from "react";
import ResultCard from "./components/ResultCard";
import AppHeader from "./components/AppHeader";
import CaptureStep from "./components/CaptureStep";
import ChallengeStep from "./components/ChallengeStep";
import { useCameraStream } from "./hooks/useCameraStream";
import { useMovingTarget } from "./hooks/useMovingTarget";
import { TARGET_SIZE, MAX_ATTEMPTS, STAGE_HEIGHT } from "./constants";
import { useBlockedState } from "./hooks/useBlockedState";

function App() {
  const [step, setStep] = useState("capture");
  const [attempt, setAttempt] = useState(1);
  const { isBlocked, setIsBlocked } = useBlockedState();
  const isCaptureStep = step === "capture" && !isBlocked;

  // Camera and target hooks
  const { videoRef, status, error, stop, restart } = useCameraStream({
    facingMode: "user",
    isActive: isCaptureStep,
  });
  const { position, isLocked, lock, reset } = useMovingTarget({
    interval: 1200,
  });

  const [snapshot, setSnapshot] = useState(null);
  const [lockedPosition, setLockedPosition] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [validationResult, setValidationResult] = useState(null);

  useEffect(() => {
    if (isBlocked) {
      setStep("blocked");
    }
  }, [isBlocked]);

  const canContinue = status === "ready" && !isLocked && !error && !isBlocked;

  const handleCaptureComplete = ({
    snapshot: image,
    lockedPosition: frozenPosition,
    challenge: nextChallenge,
  }) => {
    if (!image || !nextChallenge) {
      return;
    }

    setSnapshot(image);
    setLockedPosition(frozenPosition);
    setChallenge(nextChallenge);
    setStep("challenge");
  };

  const handleChallengeResult = ({ didPass, targetShape, targetTint }) => {
    setValidationResult({
      didPass,
      attempt,
      targetShape,
      targetTint,
    });
    setStep("result");
  };

  const resetFlowState = () => {
    setSnapshot(null);
    setLockedPosition(null);
    setChallenge(null);
    setValidationResult(null);
    reset();
    restart();
  };

  const handleRestart = () => {
    if (isBlocked) {
      return;
    }

    if (validationResult?.didPass) {
      setAttempt(1);
    } else if (validationResult) {
      // Failed attempt
      const nextAttempt = attempt + 1;
      if (nextAttempt > MAX_ATTEMPTS) {
        setIsBlocked(true);
        setStep("blocked");
        return;
      }
      setAttempt(nextAttempt);
    }

    setStep("capture");
    resetFlowState();
  };

  return (
    <div className="min-h-screen bg-[#e1e1e1] text-white p-3 md:p-10">
      <main className="mx-auto w-full max-w-7xl p-6 md:p-12 bg-[#0a285a]">
        <section className="p-5 md:p-10 bg-white space-y-8">
          <AppHeader
            step={step}
            attempt={attempt}
            maxAttempts={MAX_ATTEMPTS}
            challenge={challenge}
            hasSnapshot={Boolean(snapshot)}
          />

          {step === "capture" && (
            <CaptureStep
              stageHeight={STAGE_HEIGHT}
              videoRef={videoRef}
              targetPosition={position}
              targetSize={TARGET_SIZE}
              isLocked={isLocked}
              canContinue={canContinue}
              lockTarget={lock}
              stopStream={stop}
              onCaptureComplete={handleCaptureComplete}
            />
          )}

          {step === "challenge" && (
            <ChallengeStep
              stageHeight={STAGE_HEIGHT}
              snapshot={snapshot}
              lockedPosition={lockedPosition}
              targetSize={TARGET_SIZE}
              challenge={challenge}
              onResult={handleChallengeResult}
            />
          )}
          {step === "result" && validationResult && (
            <ResultCard
              status={validationResult.didPass ? "pass" : "fail"}
              attempt={validationResult.attempt}
              maxAttempts={MAX_ATTEMPTS}
              onRestart={handleRestart}
            />
          )}

          {step === "blocked" && (
            <ResultCard
              status="blocked"
              attempt={MAX_ATTEMPTS}
              maxAttempts={MAX_ATTEMPTS}
              onRestart={handleRestart}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
