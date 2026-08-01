import {
  useEffect,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiLock,
  FiLogIn,
  FiMail,
} from "react-icons/fi";

import {
  useNavigate,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";

function getLoginErrorMessage(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Incorrect email or password.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/too-many-requests":
      return "Too many login attempts. Please try again later.";

    case "auth/network-request-failed":
      return "Network error. Check your internet connection.";

    default:
      return "Login failed. Please check your details and try again.";
  }
}

function AdminLogin() {
  const navigate = useNavigate();

  const {
    login,
    user,
    loading: authLoading,
  } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate("/admin", {
        replace: true,
      });
    }
  }, [
    user,
    authLoading,
    navigate,
  ]);

  const handleSubmit = async (
    event,
  ) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError(
        "Email and password are required.",
      );

      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await login(email, password);

      navigate("/admin", {
        replace: true,
      });
    } catch (loginError) {
      console.error(
        "Admin login failed:",
        loginError,
      );

      setError(
        getLoginErrorMessage(
          loginError,
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10 text-slate-100">
      <div
        className="pointer-events-none absolute inset-0 grid-background opacity-60"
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

      <section className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-6 sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-brand-400/30 bg-brand-400/10 text-2xl text-brand-300">
            <FiLock />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
            Portfolio CMS
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Admin Login
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Sign in with your Firebase
            administrator account.
          </p>
        </div>

        {error && (
          <div className="mb-5 flex gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-200">
            <FiAlertCircle className="mt-1 shrink-0" />

            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Email address
            </label>

            <div className="relative">
              <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(
                    event.target.value,
                  );
                }}
                autoComplete="email"
                placeholder="admin@example.com"
                disabled={submitting}
                className="focus-ring w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-brand-400/50 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Password
            </label>

            <div className="relative">
              <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(
                    event.target.value,
                  );
                }}
                autoComplete="current-password"
                placeholder="Enter your password"
                disabled={submitting}
                className="focus-ring w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 hover:border-white/20 focus:border-brand-400/50 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3.5 font-semibold text-ink-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {submitting ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950" />

                Signing in...
              </>
            ) : (
              <>
                <FiLogIn />

                Login to Dashboard
              </>
            )}
          </button>
        </form>

        <a
          href="#/"
          className="focus-ring mt-6 block rounded-lg text-center text-sm text-slate-500 transition hover:text-brand-300"
        >
          Return to portfolio
        </a>
      </section>
    </main>
  );
}

export default AdminLogin;