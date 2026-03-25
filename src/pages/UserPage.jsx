import { useState } from "react";

export default function UserPage({ authUser, userProfile, onGoHome, onLogout, onGoToAuth }) {
  const isAuthenticated = Boolean(authUser?.user);
  const [copyMessage, setCopyMessage] = useState("");

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#08111f] px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-950/70 p-8 shadow-2xl shadow-slate-950/30">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-200">User Page</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">Login to see your details.</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Your 10-digit unique ID, current lottery number, and saved token are only visible
            after authentication.
          </p>
          <button
            type="button"
            onClick={onGoToAuth}
            className="mt-6 rounded-[1.2rem] bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Go to auth page
          </button>
        </div>
      </main>
    );
  }

  const profile = userProfile || authUser.user;
  const currentLottery = profile.activeLottery || {};
  const issuedHistory = profile.issuedLotteryHistory || [];

  const handleCopyUniqueId = async () => {
    if (!profile.uniqueUserId) {
      setCopyMessage("Unique ID not available");
      return;
    }

    try {
      await navigator.clipboard.writeText(profile.uniqueUserId);
      setCopyMessage("Copied");
    } catch {
      setCopyMessage("Copy failed");
    }
  };

  return (
    <main className="min-h-screen bg-[#08111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.24),_transparent_28%),radial-gradient(circle_at_85%_20%,_rgba(56,189,248,0.22),_transparent_24%),linear-gradient(180deg,_#08111f_0%,_#0f172a_48%,_#111827_100%)]" />
      <section className="relative mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <nav className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-slate-950/70 px-5 py-4 shadow-xl shadow-slate-950/20 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200">User Profile</p>
            <p className="mt-1 text-sm text-slate-400">{profile.name} can view saved account details here.</p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
            >
              Homepage
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              Logout
            </button>
          </div>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/25">
            <p className="text-xs uppercase tracking-[0.24em] text-sky-200">My details</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Name</p>
                <p className="mt-2 text-lg font-semibold text-white">{profile.name}</p>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
                <p className="mt-2 text-lg font-semibold text-white">{profile.email}</p>
              </div>
              <div className="rounded-[1.4rem] border border-amber-300/30 bg-amber-300/10 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-amber-200">
                  10-digit unique ID
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <p className="text-3xl font-semibold tracking-[0.2em] text-white">
                    {profile.uniqueUserId || "Not assigned yet"}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyUniqueId}
                    className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                  >
                    Copy
                  </button>
                  {copyMessage ? (
                    <span className="text-xs font-medium text-amber-100">{copyMessage}</span>
                  ) : null}
                </div>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">My token</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {profile.myToken || "No token issued yet"}
                </p>
              </div>
            </div>
          </section>

          <section className="grid gap-6">
            <article className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/25">
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">
                Current saved lottery
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Lucky number</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {currentLottery.luckyNumber || "Not issued yet"}
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Visible until</p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {currentLottery.expiresAtLabel || "No active timer"}
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-slate-950/25">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Issued numbers history
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">
                    Saved in your user database
                  </h2>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">
                  {issuedHistory.length} saved
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {issuedHistory.length ? (
                  issuedHistory.map((entry) => (
                    <div
                      key={`${entry.luckyNumber}-${entry.issuedAt || "pending"}`}
                      className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-lg font-semibold text-white">{entry.luckyNumber}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        Token: {entry.verifyToken || "Not available"}
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        Issued at: {entry.issuedAtLabel || "Just now"}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[1.4rem] border border-dashed border-white/10 bg-slate-950/35 p-4 text-sm text-slate-400">
                    No issued lottery numbers have been saved yet.
                  </div>
                )}
              </div>
            </article>
          </section>
        </div>
      </section>
    </main>
  );
}
