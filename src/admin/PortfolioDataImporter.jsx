import {
  useMemo,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiDatabase,
  FiDownloadCloud,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiRefreshCw,
  FiUploadCloud,
  FiUser,
} from "react-icons/fi";

import {
  Link,
} from "react-router-dom";

import {
  getPortfolioImportSummary,
  importPortfolioData,
} from "../services/portfolioImportService";

function SummaryCard({
  icon: Icon,
  label,
  value,
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">
            {label}
          </p>

          <p className="mt-2 font-display text-3xl font-bold text-white">
            {value}
          </p>
        </div>

        <Icon className="text-2xl text-brand-300" />
      </div>
    </article>
  );
}

function PortfolioDataImporter() {
  const summary = useMemo(
    () =>
      getPortfolioImportSummary(),
    [],
  );

  const [
    publishProjects,
    setPublishProjects,
  ] = useState(true);

  const [
    importing,
    setImporting,
  ] = useState(false);

  const [result, setResult] =
    useState(null);

  const [notice, setNotice] =
    useState(null);

  const handleImport = async () => {
    const confirmed =
      window.confirm(
        `Import ${summary.projectCount} projects and all portfolio content into Firestore?\n\nExisting matching projects will be updated instead of duplicated.`,
      );

    if (!confirmed) {
      return;
    }

    try {
      setImporting(true);
      setNotice(null);
      setResult(null);

      const importResult =
        await importPortfolioData({
          publishProjects,
        });

      setResult(importResult);

      setNotice({
        type: "success",

        message:
          "Portfolio data imported successfully.",
      });
    } catch (error) {
      console.error(
        "Portfolio import failed:",
        error,
      );

      setNotice({
        type: "error",

        message:
          error?.code ===
          "permission-denied"
            ? "Firestore denied the import. Check that you are logged in with the correct admin UID."
            : error?.message ||
              "Unable to import portfolio data.",
      });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-900/90 backdrop-blur-xl">
        <div className="container-shell flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              Portfolio CMS
            </p>

            <h1 className="mt-1 font-display text-xl font-semibold text-white">
              Import Portfolio Data
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
            >
              <FiArrowLeft />

              Projects
            </Link>

            <Link
              to="/admin/content"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-accent-400/20 bg-accent-500/[0.07] px-4 py-2.5 text-sm font-semibold text-accent-300 transition hover:border-accent-400/40"
            >
              <FiFileText />

              Site Content
            </Link>
          </div>
        </div>
      </header>

      <main className="container-shell space-y-8 py-8 sm:py-10">
        {notice && (
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm leading-6 ${
              notice.type ===
              "success"
                ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-200"
                : "border-red-400/20 bg-red-400/[0.07] text-red-200"
            }`}
          >
            {notice.type ===
            "success" ? (
              <FiCheckCircle className="mt-0.5 shrink-0 text-lg" />
            ) : (
              <FiAlertCircle className="mt-0.5 shrink-0 text-lg" />
            )}

            <span>
              {notice.message}
            </span>
          </div>
        )}

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/10 text-2xl text-brand-300">
                  <FiDatabase />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
                    Automatic Migration
                  </p>

                  <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                    Import portfolioData.js
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-400 sm:text-base">
                This tool imports your
                profile, navigation, focus
                areas, skills, experience
                and all projects directly
                into Firebase Firestore.
                You do not need to create
                projects manually.
              </p>
            </div>

            <button
              type="button"
              onClick={handleImport}
              disabled={importing}
              className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-6 py-3.5 font-semibold text-ink-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {importing ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950" />
              ) : (
                <FiUploadCloud />
              )}

              {importing
                ? "Importing Data..."
                : "Import All Data"}
            </button>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            icon={FiUser}
            label="Profile"
            value="1"
          />

          <SummaryCard
            icon={FiFolder}
            label="Projects"
            value={
              summary.projectCount
            }
          />

          <SummaryCard
            icon={FiDownloadCloud}
            label="Skill Groups"
            value={
              summary.skillGroupCount
            }
          />

          <SummaryCard
            icon={FiFileText}
            label="Experience"
            value={
              summary.experienceCount
            }
          />
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-white">
            Import Settings
          </h2>

          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <input
              type="checkbox"
              checked={publishProjects}
              onChange={(event) =>
                setPublishProjects(
                  event.target.checked,
                )
              }
              disabled={importing}
              className="mt-1 h-4 w-4 accent-cyan-400"
            />

            <span>
              <span className="block font-medium text-white">
                Publish imported projects
              </span>

              <span className="mt-1 block text-sm leading-6 text-slate-500">
                When enabled, imported
                projects will immediately
                appear on the public
                portfolio. Projects without
                cover images will use their
                fallback gradients and
                icons.
              </span>
            </span>
          </label>

          <div className="mt-5 rounded-2xl border border-amber-400/15 bg-amber-400/[0.05] p-5 text-sm leading-7 text-amber-100/80">
            Re-running the importer is
            safe. Existing projects are
            matched using their slug or
            title and updated. Existing
            Cloudinary images and links are
            preserved when the source data
            contains empty values.
          </div>
        </section>

        {result && (
          <section className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <FiCheckCircle className="text-2xl text-emerald-300" />

              <h2 className="font-display text-2xl font-semibold text-white">
                Import Completed
              </h2>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-500">
                  Total Projects
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-white">
                  {
                    result.totalProjectCount
                  }
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-500">
                  Created
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-emerald-300">
                  {
                    result.createdProjectCount
                  }
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-500">
                  Updated
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-brand-300">
                  {
                    result.updatedProjectCount
                  }
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-500">
                  Status
                </p>

                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {result.published
                    ? "Published"
                    : "Draft"}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/admin"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-400 px-5 py-3 font-semibold text-ink-950"
              >
                <FiFolder />

                Manage Projects
              </Link>

              <Link
                to="/"
                target="_blank"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white"
              >
                <FiExternalLink />

                View Portfolio
              </Link>

              <button
                type="button"
                onClick={handleImport}
                disabled={importing}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-slate-300 disabled:opacity-40"
              >
                <FiRefreshCw />

                Run Again
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default PortfolioDataImporter;