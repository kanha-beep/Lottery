import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

export default function HomePage({
  authUser,
  issuedLottery,
  verifyState,
  pageMessage,
  overview,
  onGoToAuth,
  onGoToUserPage,
  onLogout,
  onVerifyToken,
  onGenerateMainNumber,
}) {
  const isAuthenticated = Boolean(authUser?.user);
  const [countdownSeconds, setCountdownSeconds] = useState(0);
  const countdownLabel = `00:${String(Math.max(countdownSeconds, 0)).padStart(2, "0")}`;

  useEffect(() => {
    const updateTimers = () => {
      const targetTime = overview.isPreparingNextLuckyNumber
        ? overview.nextIssuedStartsAt
        : overview.currentIssuedEndsAt;
      const nextRotationAt = targetTime
        ? new Date(targetTime).getTime()
        : 0;
      const remainingMs = nextRotationAt - Date.now();
      setCountdownSeconds(remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0);
    };

    updateTimers();
    const intervalId = window.setInterval(updateTimers, 1000);

    return () => window.clearInterval(intervalId);
  }, [
    overview.currentIssuedEndsAt,
    overview.currentIssuedLuckyNumber,
    overview.isPreparingNextLuckyNumber,
    overview.nextIssuedStartsAt,
  ]);

  const hasActivePersonalNumber = Boolean(issuedLottery?.luckyNumber);
  const canIssueNewNumber = isAuthenticated && !hasActivePersonalNumber;
  const canVerifyCurrentNumber =
    isAuthenticated &&
    hasActivePersonalNumber &&
    issuedLottery.luckyNumber === overview.currentIssuedLuckyNumber;
  const winnerWasClaimed =
    !overview.currentIssuedLuckyNumber &&
    !overview.isPreparingNextLuckyNumber &&
    (verifyState.status === "jackpot" || verifyState.status === "bonus");
  const showPreparingState =
    !overview.currentIssuedLuckyNumber && Boolean(overview.nextIssuedStartsAt);
  const showWaitingState = !overview.currentIssuedLuckyNumber && !showPreparingState;
  const showEmptyRevealState =
    !overview.currentIssuedLuckyNumber &&
    !overview.isPreparingNextLuckyNumber &&
    overview.hasNumbersForCurrentReveal === false &&
    !winnerWasClaimed;
  const luckyNumberDescription = overview.currentIssuedLuckyNumber
    ? "This is the active lucky number for the current 10-second reveal."
    : showPreparingState
      ? overview.hasNumbersForNextReveal
        ? "Lucky number coming. Issue your number and unlock exciting offers."
        : "Countdown is running. Issue your number to join the next reveal."
      : winnerWasClaimed
        ? "Winner claimed. The next countdown will start the upcoming lucky-number cycle."
      : showEmptyRevealState
        ? "This reveal window has no issued numbers. The next countdown is already on the way."
        : "Lucky number coming soon. Issue your number and draw exciting offers.";
  const displayValue = overview.currentIssuedLuckyNumber
    ? overview.currentIssuedLuckyNumber
    : showPreparingState
      ? countdownLabel
      : winnerWasClaimed
        ? "Winner claimed"
      : showEmptyRevealState
        ? "No lucky number"
        : "Lucky number coming";

  return (
    <main className="min-h-screen bg-[#08111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.24),_transparent_28%),radial-gradient(circle_at_85%_20%,_rgba(56,189,248,0.22),_transparent_24%),linear-gradient(180deg,_#08111f_0%,_#0f172a_48%,_#111827_100%)]" />

      <section className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {pageMessage ? (
          <div className="pointer-events-none fixed right-4 top-4 z-50 sm:right-6 sm:top-6">
            <div className="max-w-sm rounded-[1.2rem] border border-sky-300/30 bg-slate-950/90 px-4 py-3 text-sm text-sky-100 shadow-2xl shadow-slate-950/40 backdrop-blur">
              {pageMessage}
            </div>
          </div>
        ) : null}

        <nav className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-slate-950/70 px-5 py-4 shadow-xl shadow-slate-950/20 backdrop-blur">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-300 text-lg font-bold text-slate-950">
              L
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Lottery</p>
              <p className="mt-1 text-sm text-slate-300">Lucky draw platform</p>
            </div>
          </Link>

          {isAuthenticated ? (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onGoToUserPage}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
              >
                My user page
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onGoToAuth}
              className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Login / Register
            </button>
          )}
        </nav>

        <div className="rounded-[2rem] border border-amber-300/25 bg-slate-950/80 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
            Current lucky number
          </p>
          <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
            <div>
              <h1 className="text-4xl font-semibold tracking-[0.24em] text-white sm:text-5xl">
                {displayValue}
              </h1>
              <p className="mt-2 text-sm text-slate-300">{luckyNumberDescription}</p>
              <p className="mt-2 text-sm font-medium text-amber-100">
                {overview.currentIssuedLuckyNumber
                  ? `Lucky number changes in: ${countdownSeconds}s`
                  : showPreparingState
                    ? `Next lucky number in: ${countdownSeconds}s`
                    : winnerWasClaimed
                      ? "Claim complete. Next countdown begins in the next cycle"
                    : showEmptyRevealState
                      ? "Waiting for the next countdown cycle"
                    : showWaitingState
                      ? "Issue a number to join the upcoming lucky-number cycle"
                      : "Waiting for issued numbers"}
              </p>
            </div>

            <div className="w-full rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                Verify number
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Verify automatically using your saved unique ID from the user profile.
              </p>
              <button
                type="button"
                onClick={onVerifyToken}
                className="mt-3 w-full rounded-[1.2rem] bg-amber-300 px-4 py-3 text-sm font-semibold text-slate-950"
                disabled={verifyState.loading || !canVerifyCurrentNumber}
              >
                {verifyState.loading
                  ? "Verifying..."
                  : isAuthenticated
                    ? canVerifyCurrentNumber
                      ? "Verify number"
                      : "Wait for your number"
                    : "Login to verify"}
              </button>
            </div>
          </div>
        </div>

        <section className="mt-6 rounded-[2rem] border border-white/10 bg-slate-950/45 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur">
          <button
            type="button"
            onClick={onGenerateMainNumber}
            className="w-full rounded-[1.4rem] bg-sky-300 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-sky-200 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-200"
            disabled={isAuthenticated && !canIssueNewNumber}
          >
            {isAuthenticated
              ? canIssueNewNumber
                ? "Generate my lottery number"
                : "You already have a lottery number"
              : "Login to generate my lottery number"}
          </button>

          {verifyState.message ? (
            <div
              className={`mt-6 rounded-[1.6rem] border p-5 ${
                verifyState.status === "jackpot" || verifyState.status === "bonus"
                  ? "border-emerald-400/20 bg-emerald-400/10"
                  : "border-rose-400/20 bg-rose-400/10"
              }`}
            >
              <p className="text-lg font-semibold text-white">{verifyState.message}</p>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}
