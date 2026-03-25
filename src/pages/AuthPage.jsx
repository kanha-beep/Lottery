export default function AuthPage({
  authMode,
  authForm,
  authState,
  onModeChange,
  onFormChange,
  onSubmit,
}) {
  return (
    <main className="min-h-screen bg-[#08111f] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.24),_transparent_28%),radial-gradient(circle_at_85%_20%,_rgba(56,189,248,0.22),_transparent_24%),linear-gradient(180deg,_#08111f_0%,_#0f172a_48%,_#111827_100%)]" />
      <section className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-4xl border border-white/10 bg-slate-950/50 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Lottery Auth</p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight text-white">
              Sign in first, then enter the lucky-number arena.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              This is a dedicated auth page. After login or register, we redirect you to
              the main lottery page and issue your personal lucky number plus token.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur">
            <div className="flex gap-2 rounded-full border border-white/10 bg-slate-950/45 p-1">
              <button
                type="button"
                onClick={() => onModeChange("login")}
                className={`flex-1 rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] ${
                  authMode === "login" ? "bg-amber-300 text-slate-950" : "text-slate-300"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => onModeChange("register")}
                className={`flex-1 rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] ${
                  authMode === "register" ? "bg-amber-300 text-slate-950" : "text-slate-300"
                }`}
              >
                Register
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
              {authMode === "register" ? (
                <input
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-500"
                  name="name"
                  value={authForm.name}
                  onChange={onFormChange}
                  placeholder="Full name"
                  required
                />
              ) : null}

              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-500"
                name="email"
                type="email"
                value={authForm.email}
                onChange={onFormChange}
                placeholder="Email"
                required
              />
              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-500"
                name="password"
                type="password"
                value={authForm.password}
                onChange={onFormChange}
                placeholder="Password"
                required
              />

              <button
                type="submit"
                className="w-full rounded-[1.3rem] bg-amber-300 px-4 py-3 text-sm font-semibold text-slate-950"
                disabled={authState.loading}
              >
                {authState.loading
                  ? "Please wait..."
                  : authMode === "register"
                    ? "Create account"
                    : "Login"}
              </button>
            </form>

            {authState.message ? (
              <div
                className={`mt-4 rounded-[1.2rem] border px-4 py-3 text-sm ${
                  authState.status === "success"
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                }`}
              >
                {authState.message}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
