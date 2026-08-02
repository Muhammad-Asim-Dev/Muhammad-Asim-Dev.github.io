import { Component } from "react";

import {
  FiAlertTriangle,
  FiHome,
  FiRefreshCw,
} from "react-icons/fi";

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(
    error,
  ) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(
    error,
    errorInfo,
  ) {
    console.error(
      "Portfolio application error:",
      error,
      errorInfo,
    );
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReturnHome = () => {
    window.location.href = "/#/";
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const showTechnicalMessage =
      import.meta.env.DEV;

    return (
      <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10 text-slate-100">
        <div
          className="grid-background pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <section className="glass-panel relative z-10 w-full max-w-xl rounded-3xl p-7 text-center sm:p-10">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-red-400/25 bg-red-400/[0.08] text-3xl text-red-300">
            <FiAlertTriangle />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-red-300">
            Application Error
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Something went wrong
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-400">
            The portfolio encountered an
            unexpected error. Your Firestore
            data has not been removed.
            Reload the page to try again.
          </p>

          {showTechnicalMessage &&
            this.state.error?.message && (
              <pre className="mt-6 overflow-x-auto rounded-2xl border border-red-400/15 bg-black/25 p-4 text-left text-xs leading-6 text-red-200">
                {
                  this.state.error
                    .message
                }
              </pre>
            )}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={
                this.handleReload
              }
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3 font-semibold text-ink-950"
            >
              <FiRefreshCw />

              Reload Page
            </button>

            <button
              type="button"
              onClick={
                this.handleReturnHome
              }
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-slate-200"
            >
              <FiHome />

              Portfolio Home
            </button>
          </div>
        </section>
      </main>
    );
  }
}

export default AppErrorBoundary;