import {
  FiArrowLeft,
  FiHome,
} from "react-icons/fi";

import {
  Link,
  useNavigate,
} from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10 text-slate-100">
      <div
        className="grid-background pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-brand-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-[10%] right-[8%] h-80 w-80 rounded-full bg-accent-500/10 blur-3xl"
        aria-hidden="true"
      />

      <section className="glass-panel relative z-10 w-full max-w-xl rounded-3xl p-8 text-center sm:p-10">
        <p className="gradient-text font-display text-7xl font-bold sm:text-8xl">
          404
        </p>

        <h1 className="mt-4 font-display text-3xl font-bold text-white">
          Page not found
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400">
          The requested portfolio or admin
          page does not exist.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3 font-semibold text-ink-950"
          >
            <FiHome />

            Portfolio Home
          </Link>

          <button
            type="button"
            onClick={() =>
              navigate(-1)
            }
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-slate-200"
          >
            <FiArrowLeft />

            Go Back
          </button>
        </div>
      </section>
    </main>
  );
}

export default NotFound;