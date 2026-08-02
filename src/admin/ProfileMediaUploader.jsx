import {
  useRef,
  useState,
} from "react";

import {
  FiFileText,
  FiImage,
  FiTrash2,
  FiUploadCloud,
} from "react-icons/fi";

import {
  uploadImage,
  uploadResume,
} from "../services/cloudinaryService";

function formatBytes(bytes) {
  if (!bytes) {
    return "";
  }

  return `${(
    bytes /
    (1024 * 1024)
  ).toFixed(2)} MB`;
}

function ProgressBar({
  label,
  progress,
}) {
  return (
    <div className="rounded-xl border border-brand-400/20 bg-brand-400/[0.06] p-4">
      <div className="flex justify-between gap-3 text-sm">
        <span className="text-slate-300">
          {label}
        </span>

        <span className="font-semibold text-brand-300">
          {progress}%
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-400 to-accent-500"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}

function ProfileMediaUploader({
  avatar,
  resumeFile,
  onAvatarChange,
  onResumeChange,
  onUploadingChange,
  disabled = false,
}) {
  const avatarInputRef =
    useRef(null);

  const resumeInputRef =
    useRef(null);

  const [
    avatarUploading,
    setAvatarUploading,
  ] = useState(false);

  const [
    resumeUploading,
    setResumeUploading,
  ] = useState(false);

  const [
    avatarProgress,
    setAvatarProgress,
  ] = useState(0);

  const [
    resumeProgress,
    setResumeProgress,
  ] = useState(0);

  const [error, setError] =
    useState("");

  const setUploading = (value) => {
    if (
      typeof onUploadingChange ===
      "function"
    ) {
      onUploadingChange(value);
    }
  };

  const handleAvatarUpload =
    async (event) => {
      const file =
        event.target.files?.[0];

      event.target.value = "";

      if (!file) {
        return;
      }

      try {
        setError("");
        setAvatarUploading(true);
        setAvatarProgress(0);
        setUploading(true);

        const uploadedAvatar =
          await uploadImage(file, {
            folder:
              "portfolio/profile",

            onProgress:
              setAvatarProgress,
          });

        onAvatarChange(
          uploadedAvatar,
        );
      } catch (uploadError) {
        console.error(
          "Avatar upload failed:",
          uploadError,
        );

        setError(
          uploadError.message ||
            "Unable to upload avatar.",
        );
      } finally {
        setAvatarUploading(false);
        setAvatarProgress(0);
        setUploading(false);
      }
    };

  const handleResumeUpload =
    async (event) => {
      const file =
        event.target.files?.[0];

      event.target.value = "";

      if (!file) {
        return;
      }

      try {
        setError("");
        setResumeUploading(true);
        setResumeProgress(0);
        setUploading(true);

        const uploadedResume =
          await uploadResume(file, {
            folder:
              "portfolio/resumes",

            onProgress:
              setResumeProgress,
          });

        onResumeChange(
          uploadedResume,
        );
      } catch (uploadError) {
        console.error(
          "Resume upload failed:",
          uploadError,
        );

        setError(
          uploadError.message ||
            "Unable to upload resume.",
        );
      } finally {
        setResumeUploading(false);
        setResumeProgress(0);
        setUploading(false);
      }
    };

  const uploadDisabled =
    disabled ||
    avatarUploading ||
    resumeUploading;

  return (
    <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-2">
      {error && (
        <div className="rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-200 lg:col-span-2">
          {error}
        </div>
      )}

      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
        <div className="flex items-center gap-3">
          <FiImage className="text-xl text-brand-300" />

          <div>
            <h3 className="font-display font-semibold text-white">
              Profile Image
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Recommended square image.
            </p>
          </div>
        </div>

        <input
          ref={avatarInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={
            handleAvatarUpload
          }
          disabled={uploadDisabled}
          className="hidden"
        />

        {avatarUploading ? (
          <div className="mt-5">
            <ProgressBar
              label="Uploading profile image"
              progress={
                avatarProgress
              }
            />
          </div>
        ) : avatar?.url ? (
          <div className="mt-5">
            <img
              src={avatar.url}
              alt="Profile preview"
              className="h-40 w-40 rounded-3xl border border-white/10 object-cover"
            />

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  avatarInputRef.current?.click()
                }
                disabled={uploadDisabled}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300 disabled:opacity-40"
              >
                <FiUploadCloud />

                Replace
              </button>

              <button
                type="button"
                onClick={() =>
                  onAvatarChange(null)
                }
                disabled={uploadDisabled}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-2 text-sm font-semibold text-red-300 disabled:opacity-40"
              >
                <FiTrash2 />

                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              avatarInputRef.current?.click()
            }
            disabled={uploadDisabled}
            className="focus-ring mt-5 grid min-h-40 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-5 text-center disabled:opacity-40"
          >
            <span>
              <FiUploadCloud className="mx-auto text-3xl text-brand-300" />

              <span className="mt-3 block font-medium text-slate-200">
                Upload profile image
              </span>

              <span className="mt-1 block text-xs text-slate-500">
                JPG, PNG or WebP
              </span>
            </span>
          </button>
        )}
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
        <div className="flex items-center gap-3">
          <FiFileText className="text-xl text-accent-300" />

          <div>
            <h3 className="font-display font-semibold text-white">
              Resume
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              PDF only, maximum 5 MB.
            </p>
          </div>
        </div>

        <input
          ref={resumeInputRef}
          type="file"
          accept="application/pdf,.pdf"
          onChange={
            handleResumeUpload
          }
          disabled={uploadDisabled}
          className="hidden"
        />

        {resumeUploading ? (
          <div className="mt-5">
            <ProgressBar
              label="Uploading resume"
              progress={
                resumeProgress
              }
            />
          </div>
        ) : resumeFile?.url ? (
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start gap-3">
              <FiFileText className="mt-1 shrink-0 text-2xl text-accent-300" />

              <div className="min-w-0">
                <p className="truncate font-medium text-white">
                  {resumeFile.originalName
                    ? `${resumeFile.originalName}.pdf`
                    : "Portfolio Resume.pdf"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatBytes(
                    resumeFile.bytes,
                  ) || "Cloudinary PDF"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={resumeFile.url}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-accent-400/25 bg-accent-500/[0.08] px-4 py-2 text-sm font-semibold text-accent-300"
              >
                View PDF
              </a>

              <button
                type="button"
                onClick={() =>
                  resumeInputRef.current?.click()
                }
                disabled={uploadDisabled}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300 disabled:opacity-40"
              >
                <FiUploadCloud />

                Replace
              </button>

              <button
                type="button"
                onClick={() =>
                  onResumeChange(null)
                }
                disabled={uploadDisabled}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-2 text-sm font-semibold text-red-300 disabled:opacity-40"
              >
                <FiTrash2 />

                Remove
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              resumeInputRef.current?.click()
            }
            disabled={uploadDisabled}
            className="focus-ring mt-5 grid min-h-40 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-5 text-center disabled:opacity-40"
          >
            <span>
              <FiUploadCloud className="mx-auto text-3xl text-accent-300" />

              <span className="mt-3 block font-medium text-slate-200">
                Upload resume PDF
              </span>
            </span>
          </button>
        )}
      </section>
    </div>
  );
}

export default ProfileMediaUploader;