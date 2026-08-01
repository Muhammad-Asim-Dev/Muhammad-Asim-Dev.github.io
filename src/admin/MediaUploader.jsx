import {
  useRef,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiImage,
  FiPlus,
  FiTrash2,
  FiUploadCloud,
} from "react-icons/fi";

import {
  uploadImage,
} from "../services/cloudinaryService";

const MAX_SCREENSHOTS = 12;

function formatFileSize(bytes) {
  if (!bytes) {
    return "";
  }

  const megabytes =
    bytes / (1024 * 1024);

  return `${megabytes.toFixed(2)} MB`;
}

function UploadProgress({
  label,
  progress,
}) {
  return (
    <div className="rounded-xl border border-brand-400/20 bg-brand-400/[0.06] p-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-300">
          {label}
        </span>

        <span className="font-semibold text-brand-300">
          {progress}%
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-400 to-accent-500 transition-[width] duration-200"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}

function MediaUploader({
  coverImage,
  screenshots,
  onCoverImageChange,
  onScreenshotsChange,
  onUploadingChange,
  disabled = false,
}) {
  const coverInputRef =
    useRef(null);

  const screenshotsInputRef =
    useRef(null);

  const [
    coverUploading,
    setCoverUploading,
  ] = useState(false);

  const [
    screenshotsUploading,
    setScreenshotsUploading,
  ] = useState(false);

  const [
    coverProgress,
    setCoverProgress,
  ] = useState(0);

  const [
    screenshotProgress,
    setScreenshotProgress,
  ] = useState(0);

  const [
    currentScreenshot,
    setCurrentScreenshot,
  ] = useState("");

  const [error, setError] =
    useState("");

  const updateUploadingState = (
    coverState,
    screenshotState,
  ) => {
    if (
      typeof onUploadingChange ===
      "function"
    ) {
      onUploadingChange(
        coverState ||
          screenshotState,
      );
    }
  };

  const handleCoverUpload = async (
    event,
  ) => {
    const file =
      event.target.files?.[0];

    event.target.value = "";

    if (!file) {
      return;
    }

    try {
      setError("");
      setCoverUploading(true);
      setCoverProgress(0);

      updateUploadingState(
        true,
        screenshotsUploading,
      );

      const uploadedImage =
        await uploadImage(file, {
          folder:
            "portfolio/projects/covers",

          onProgress:
            setCoverProgress,
        });

      onCoverImageChange(
        uploadedImage,
      );
    } catch (uploadError) {
      console.error(
        "Cover upload failed:",
        uploadError,
      );

      setError(
        uploadError.message ||
          "Unable to upload cover image.",
      );
    } finally {
      setCoverUploading(false);
      setCoverProgress(0);

      updateUploadingState(
        false,
        screenshotsUploading,
      );
    }
  };

  const handleScreenshotsUpload =
    async (event) => {
      const selectedFiles =
        Array.from(
          event.target.files || [],
        );

      event.target.value = "";

      if (
        selectedFiles.length === 0
      ) {
        return;
      }

      const remainingSlots =
        MAX_SCREENSHOTS -
        screenshots.length;

      if (remainingSlots <= 0) {
        setError(
          `Maximum ${MAX_SCREENSHOTS} screenshots are allowed.`,
        );

        return;
      }

      const filesToUpload =
        selectedFiles.slice(
          0,
          remainingSlots,
        );

      if (
        selectedFiles.length >
        remainingSlots
      ) {
        setError(
          `Only ${remainingSlots} more screenshot(s) can be added.`,
        );
      } else {
        setError("");
      }

      try {
        setScreenshotsUploading(
          true,
        );

        updateUploadingState(
          coverUploading,
          true,
        );

        const uploadedScreenshots =
          [];

        for (
          let index = 0;
          index <
          filesToUpload.length;
          index += 1
        ) {
          const file =
            filesToUpload[index];

          setCurrentScreenshot(
            `Uploading ${index + 1} of ${filesToUpload.length}: ${file.name}`,
          );

          setScreenshotProgress(0);

          const uploadedImage =
            await uploadImage(file, {
              folder:
                "portfolio/projects/screenshots",

              onProgress:
                setScreenshotProgress,
            });

          uploadedScreenshots.push(
            uploadedImage,
          );
        }

        onScreenshotsChange([
          ...screenshots,
          ...uploadedScreenshots,
        ]);
      } catch (uploadError) {
        console.error(
          "Screenshot upload failed:",
          uploadError,
        );

        setError(
          uploadError.message ||
            "Unable to upload screenshots.",
        );
      } finally {
        setScreenshotsUploading(
          false,
        );

        setScreenshotProgress(0);
        setCurrentScreenshot("");

        updateUploadingState(
          coverUploading,
          false,
        );
      }
    };

  const removeScreenshot = (
    screenshotIndex,
  ) => {
    const updatedScreenshots =
      screenshots.filter(
        (_, index) =>
          index !== screenshotIndex,
      );

    onScreenshotsChange(
      updatedScreenshots,
    );
  };

  const uploadDisabled =
    disabled ||
    coverUploading ||
    screenshotsUploading;

  return (
    <div className="space-y-8">
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-200">
          <FiAlertCircle className="mt-1 shrink-0" />

          <span>{error}</span>
        </div>
      )}

      <section>
        <div className="mb-4">
          <h4 className="font-display text-base font-semibold text-white">
            Cover Image
          </h4>

          <p className="mt-1 text-sm text-slate-500">
            Recommended landscape ratio:
            16:9.
          </p>
        </div>

        <input
          ref={coverInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleCoverUpload}
          disabled={uploadDisabled}
          className="hidden"
        />

        {coverUploading && (
          <UploadProgress
            label="Uploading cover image"
            progress={coverProgress}
          />
        )}

        {!coverUploading &&
          coverImage?.url && (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <div className="aspect-video overflow-hidden bg-ink-900">
                <img
                  src={coverImage.url}
                  alt="Project cover preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-200">
                    {coverImage.originalName ||
                      "Project cover"}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {coverImage.width &&
                    coverImage.height
                      ? `${coverImage.width} × ${coverImage.height}`
                      : "Cloudinary image"}

                    {coverImage.bytes
                      ? ` · ${formatFileSize(
                          coverImage.bytes,
                        )}`
                      : ""}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      coverInputRef.current?.click()
                    }
                    disabled={
                      uploadDisabled
                    }
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-brand-400/20 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300 transition hover:border-brand-400/40 disabled:opacity-40"
                  >
                    <FiUploadCloud />

                    Replace
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onCoverImageChange(
                        null,
                      )
                    }
                    disabled={
                      uploadDisabled
                    }
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-2 text-sm font-semibold text-red-300 transition hover:border-red-400/40 disabled:opacity-40"
                  >
                    <FiTrash2 />

                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

        {!coverUploading &&
          !coverImage?.url && (
            <button
              type="button"
              onClick={() =>
                coverInputRef.current?.click()
              }
              disabled={uploadDisabled}
              className="focus-ring grid min-h-52 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 text-center transition hover:border-brand-400/40 hover:bg-brand-400/[0.04] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>
                <FiUploadCloud className="mx-auto text-4xl text-brand-300" />

                <span className="mt-4 block font-semibold text-slate-200">
                  Upload cover image
                </span>

                <span className="mt-2 block text-sm text-slate-500">
                  JPG, PNG, WebP or GIF.
                  Maximum 10 MB.
                </span>
              </span>
            </button>
          )}
      </section>

      <section className="border-t border-white/10 pt-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h4 className="font-display text-base font-semibold text-white">
              Project Screenshots
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              {screenshots.length} of{" "}
              {MAX_SCREENSHOTS} screenshots
              added.
            </p>
          </div>

          <input
            ref={screenshotsInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={
              handleScreenshotsUpload
            }
            disabled={uploadDisabled}
            className="hidden"
          />

          <button
            type="button"
            onClick={() =>
              screenshotsInputRef.current?.click()
            }
            disabled={
              uploadDisabled ||
              screenshots.length >=
                MAX_SCREENSHOTS
            }
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2.5 text-sm font-semibold text-brand-300 transition hover:border-brand-400/45 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiPlus />

            Add Screenshots
          </button>
        </div>

        {screenshotsUploading && (
          <UploadProgress
            label={
              currentScreenshot ||
              "Uploading screenshots"
            }
            progress={
              screenshotProgress
            }
          />
        )}

        {!screenshotsUploading &&
          screenshots.length === 0 && (
            <button
              type="button"
              onClick={() =>
                screenshotsInputRef.current?.click()
              }
              disabled={uploadDisabled}
              className="focus-ring grid min-h-44 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-6 text-center transition hover:border-brand-400/40 disabled:opacity-40"
            >
              <span>
                <FiImage className="mx-auto text-3xl text-brand-300" />

                <span className="mt-3 block font-medium text-slate-200">
                  Select multiple screenshots
                </span>

                <span className="mt-2 block text-sm text-slate-500">
                  You can select several
                  images together.
                </span>
              </span>
            </button>
          )}

        {screenshots.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map(
              (
                screenshot,
                screenshotIndex,
              ) => (
                <article
                  key={`${screenshot.publicId || screenshot.url}-${screenshotIndex}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                >
                  <div className="relative aspect-video overflow-hidden bg-ink-900">
                    <img
                      src={screenshot.url}
                      alt={`Project screenshot ${screenshotIndex + 1}`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />

                    <span className="absolute left-3 top-3 rounded-full bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-slate-200 backdrop-blur">
                      {screenshotIndex + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        removeScreenshot(
                          screenshotIndex,
                        )
                      }
                      disabled={
                        uploadDisabled
                      }
                      aria-label={`Remove screenshot ${screenshotIndex + 1}`}
                      className="focus-ring absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-xl border border-red-300/20 bg-ink-950/85 text-red-300 backdrop-blur transition hover:border-red-300/50 disabled:opacity-40"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  <div className="p-3">
                    <p className="truncate text-xs text-slate-500">
                      {screenshot.originalName ||
                        screenshot.publicId ||
                        "Screenshot"}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        )}
      </section>

      <p className="text-xs leading-6 text-slate-600">
        Removing an image here removes it
        from this project form. Permanent
        deletion from the Cloudinary account
        requires a secure signed server-side
        operation.
      </p>
    </div>
  );
}

export default MediaUploader;