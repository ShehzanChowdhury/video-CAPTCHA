import PrimaryButton from "./ui/PrimaryButton";
import { resultStatuses } from "../constants";

export default function ResultCard({
  status,
  attempt = 1,
  maxAttempts = 3,
  onRestart,
}) {
  const resultStatus = resultStatuses[status] ?? resultStatuses.fail;
  const showAction = status !== "blocked";
  const nextAttempt = Math.min(attempt + 1, maxAttempts);
  const attemptsRemaining = Math.max(maxAttempts - attempt, 0);

  return (
    <div className="flex w-full items-center justify-center px-6 py-12">
      <div className="w-full max-w-xl space-y-6 border border-slate-800 bg-slate-900/70 p-10 text-center shadow-2xl">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {resultStatus.title}
        </h1>
        <p className="text-base text-slate-300">{resultStatus.message}</p>

        {status === "fail" ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
            <p>Attempts remaining: {attemptsRemaining}</p>
          </div>
        ) : null}

        {showAction ? (
          <PrimaryButton onClick={onRestart}>
            {status === "pass"
              ? "Restart verification"
              : `Try again (Attempt ${nextAttempt} of ${maxAttempts})`}
          </PrimaryButton>
        ) : null}
      </div>
    </div>
  );
}
