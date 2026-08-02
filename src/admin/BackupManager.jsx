import {
  useRef,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiArrowLeft,
  FiCheckCircle,
  FiDatabase,
  FiDownload,
  FiFileText,
  FiRefreshCw,
  FiUpload,
} from "react-icons/fi";

import {
  Link,
} from "react-router-dom";

import {
  downloadPortfolioBackup,
  readPortfolioBackupFile,
  restorePortfolioBackup,
} from "../services/backupService";

function formatBackupDate(value) {
  if (!value) {
    return "Unknown date";
  }

  const date = new Date(value);

  if (
    Number.isNaN(date.getTime())
  ) {
    return value;
  }

  return date.toLocaleString();
}

function BackupManager() {
  const fileInputRef =
    useRef(null);

  const [
    exporting,
    setExporting,
  ] = useState(false);

  const [
    readingFile,
    setReadingFile,
  ] = useState(false);

  const [
    restoring,
    setRestoring,
  ] = useState(false);

  const [
    selectedFileName,
    setSelectedFileName,
  ] = useState("");

  const [
    parsedBackup,
    setParsedBackup,
  ] = useState(null);

  const [
    backupSummary,
    setBackupSummary,
  ] = useState(null);

  const [
    restoreProjectData,
    setRestoreProjectData,
  ] = useState(true);

  const [
    restoreSiteContentData,
    setRestoreSiteContentData,
  ] = useState(true);

  const [notice, setNotice] =
    useState(null);

  const operationRunning =
    exporting ||
    readingFile ||
    restoring;

  const showNotice = (
    type,
    message,
  ) => {
    setNotice({
      type,
      message,
    });
  };

  const resetImport = () => {
    setSelectedFileName("");
    setParsedBackup(null);
    setBackupSummary(null);

    if (fileInputRef.current) {
      fileInputRef.current.value =
        "";
    }
  };

  const handleDownloadBackup =
    async () => {
      try {
        setExporting(true);
        setNotice(null);

        const result =
          await downloadPortfolioBackup();

        showNotice(
          "success",
          `Backup downloaded successfully. ${result.projectCount} project(s) included.`,
        );
      } catch (error) {
        console.error(
          "Backup export failed:",
          error,
        );

        showNotice(
          "error",
          error?.code ===
            "permission-denied"
            ? "Firestore denied backup access. Confirm that you are logged in as the correct admin."
            : error?.message ||
                "Unable to download the portfolio backup.",
        );
      } finally {
        setExporting(false);
      }
    };

  const handleBackupFileChange =
    async (event) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      try {
        setReadingFile(true);
        setNotice(null);

        const result =
          await readPortfolioBackupFile(
            file,
          );

        setSelectedFileName(
          file.name,
        );

        setParsedBackup(
          result.backup,
        );

        setBackupSummary(
          result.summary,
        );

        showNotice(
          "success",
          "Backup file validated successfully.",
        );
      } catch (error) {
        console.error(
          "Backup file error:",
          error,
        );

        resetImport();

        showNotice(
          "error",
          error?.message ||
            "Unable to read the backup file.",
        );
      } finally {
        setReadingFile(false);
      }
    };

  const handleRestore = async () => {
    if (!parsedBackup) {
      showNotice(
        "error",
        "Select and validate a backup file first.",
      );

      return;
    }

    if (
      !restoreProjectData &&
      !restoreSiteContentData
    ) {
      showNotice(
        "error",
        "Select Projects, Site Content, or both.",
      );

      return;
    }

    const selectedSections = [
      restoreProjectData
        ? "projects"
        : "",

      restoreSiteContentData
        ? "site content"
        : "",
    ]
      .filter(Boolean)
      .join(" and ");

    const confirmed =
      window.confirm(
        `Restore ${selectedSections} from "${selectedFileName}"?\n\nExisting documents with matching IDs will be merged and updated. This action cannot be automatically undone.`,
      );

    if (!confirmed) {
      return;
    }

    try {
      setRestoring(true);
      setNotice(null);

      const result =
        await restorePortfolioBackup(
          parsedBackup,
          {
            restoreProjectData,

            restoreSiteContentData,
          },
        );

      const resultMessages = [];

      if (restoreProjectData) {
        resultMessages.push(
          `${result.restoredProjectCount} project(s) restored`,
        );
      }

      if (
        restoreSiteContentData
      ) {
        resultMessages.push(
          result.restoredSiteContent
            ? "site content restored"
            : "backup did not contain site content",
        );
      }

      showNotice(
        "success",
        resultMessages.join(
          " and ",
        ) + ".",
      );
    } catch (error) {
      console.error(
        "Backup restore failed:",
        error,
      );

      showNotice(
        "error",
        error?.code ===
          "permission-denied"
          ? "Firestore denied the restore operation. Check your admin UID and Firestore rules."
          : error?.message ||
              "Unable to restore the backup.",
      );
    } finally {
      setRestoring(false);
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
              Backup & Recovery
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
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/10 text-xl text-brand-300">
                  <FiDatabase />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                    Export
                  </p>

                  <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                    Download Firestore Backup
                  </h2>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-400">
                Download projects, project
                ordering, publishing status,
                Cloudinary media references,
                profile content, skills and
                experience as a JSON file.
              </p>
            </div>

            <button
              type="button"
              onClick={
                handleDownloadBackup
              }
              disabled={
                operationRunning
              }
              className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-6 py-3.5 font-semibold text-ink-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {exporting ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950" />
              ) : (
                <FiDownload />
              )}

              {exporting
                ? "Creating Backup..."
                : "Download Backup"}
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-400/15 bg-amber-400/[0.05] p-4 text-sm leading-7 text-amber-100/80">
            This backup contains Firestore
            data and Cloudinary URLs. It
            does not download the actual
            image or PDF files stored in
            Cloudinary.
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-accent-400/25 bg-accent-500/10 text-xl text-accent-300">
                <FiUpload />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-300">
                  Restore
                </p>

                <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                  Import Backup
                </h2>
              </div>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400">
              Imported documents use merge
              mode. Existing documents with
              matching IDs are updated.
              Documents that are not present
              in the backup are not deleted.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={
              handleBackupFileChange
            }
            disabled={
              operationRunning
            }
            className="hidden"
          />

          <div className="mt-6">
            <button
              type="button"
              onClick={() =>
                fileInputRef.current?.click()
              }
              disabled={
                operationRunning
              }
              className="focus-ring grid min-h-44 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 text-center transition hover:border-brand-400/40 hover:bg-brand-400/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>
                {readingFile ? (
                  <span className="mx-auto block h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-brand-400" />
                ) : (
                  <FiUpload className="mx-auto text-4xl text-brand-300" />
                )}

                <span className="mt-4 block font-semibold text-slate-200">
                  {readingFile
                    ? "Validating backup..."
                    : "Select JSON backup"}
                </span>

                <span className="mt-2 block text-sm text-slate-500">
                  Maximum file size: 10 MB
                </span>
              </span>
            </button>
          </div>

          {backupSummary && (
            <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    Valid Backup
                  </p>

                  <p className="mt-1 break-all text-sm text-slate-400">
                    {selectedFileName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={
                    resetImport
                  }
                  disabled={
                    operationRunning
                  }
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300 disabled:opacity-40"
                >
                  <FiRefreshCw />

                  Choose Another
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                    Projects
                  </p>

                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    {
                      backupSummary.projectCount
                    }
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                    Site Content
                  </p>

                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {backupSummary.hasSiteContent
                      ? "Included"
                      : "Not included"}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                    Exported
                  </p>

                  <p className="mt-2 text-sm font-medium leading-6 text-white">
                    {formatBackupDate(
                      backupSummary.exportedAt,
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

          {parsedBackup && (
            <div className="mt-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Restore Options
              </h3>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <input
                    type="checkbox"
                    checked={
                      restoreProjectData
                    }
                    onChange={(
                      event,
                    ) =>
                      setRestoreProjectData(
                        event.target
                          .checked,
                      )
                    }
                    disabled={
                      operationRunning
                    }
                    className="mt-1 h-4 w-4 accent-cyan-400"
                  />

                  <span>
                    <span className="block font-medium text-white">
                      Restore Projects
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      Restore project data,
                      media references and
                      publishing status.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <input
                    type="checkbox"
                    checked={
                      restoreSiteContentData
                    }
                    onChange={(
                      event,
                    ) =>
                      setRestoreSiteContentData(
                        event.target
                          .checked,
                      )
                    }
                    disabled={
                      operationRunning ||
                      !backupSummary
                        ?.hasSiteContent
                    }
                    className="mt-1 h-4 w-4 accent-violet-400"
                  />

                  <span>
                    <span className="block font-medium text-white">
                      Restore Site Content
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      Restore profile,
                      skills, focus areas and
                      experience.
                    </span>
                  </span>
                </label>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={
                    handleRestore
                  }
                  disabled={
                    operationRunning ||
                    (!restoreProjectData &&
                      !restoreSiteContentData)
                  }
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300/25 bg-amber-300/[0.09] px-6 py-3 font-semibold text-amber-100 transition hover:border-amber-300/45 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {restoring ? (
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-amber-100/25 border-t-amber-100" />
                  ) : (
                    <FiRefreshCw />
                  )}

                  {restoring
                    ? "Restoring..."
                    : "Restore Selected Data"}
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="font-display text-lg font-semibold text-white">
            Recommended Backup Routine
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Download a backup after adding
            important projects, changing
            profile content, or before making
            major CMS changes. Store the JSON
            file somewhere outside the
            project repository.
          </p>
        </section>
      </main>
    </div>
  );
}

export default BackupManager;