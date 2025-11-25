import WatermarkShape from "./WatermarkShape";

export default function AppHeader({
  step,
  attempt,
  maxAttempts,
  challenge,
  hasSnapshot,
}) {
  const showTarget = step === "challenge" && challenge && hasSnapshot;

  return (
    <header className="space-y-3 text-center">
      <span className="text-xs font-normal text-slate-700">
        Attempt {Math.min(attempt, maxAttempts)} of {maxAttempts}
      </span>

      {step === "capture" ? (
        <h1 className="text-3xl text-black font-bold sm:text-4xl py-5 h-[82px]">
          Take Selfie
        </h1>
      ) : null}

      {showTarget ? (
        <div className="flex gap-4 text-left rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <WatermarkShape
            shape={challenge.targetShape}
            tint={challenge.targetTint}
          />
          <div>
            <p className="text-xs uppercase text-slate-200">Target</p>
            <p className="text-lg font-semibold text-white">
              Select all{" "}
              <span className="font-semibold text-white">
                {challenge.targetTint}
              </span>{" "}
              <span className="font-semibold text-white">
                {challenge.targetShape}
              </span>
              .
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
