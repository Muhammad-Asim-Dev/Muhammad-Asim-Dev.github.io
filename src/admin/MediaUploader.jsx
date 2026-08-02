import {
  useRef,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiImage,
  FiMove,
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

function isImageFile(file) {
  return (
    file instanceof File &&
    file.type.startsWith("image/")
  );
}

function UploadProgress({
  label,
  progress,
}) {
  return (
    <div className="rounded-xl border border-brand-400/20 bg-brand-400/[0.06] p-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="truncate text-slate-300">
          {label}
        </span>

        <span className="shrink-0 font-semibold text-brand-300">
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

  const [
    coverDragActive,
    setCoverDragActive,
  ] = useState(false);

  const [
    screenshotsDragActive,
    setScreenshotsDragActive,
  ] = useState(false);

  const [
    draggedScreenshotIndex,
    setDraggedScreenshotIndex,
  ] = useState(null);

  const [
    screenshotDropIndex,
    setScreenshotDropIndex,
  ] = useState(null);

  const [error, setError] =
    useState("");

  const setParentUploading = (
    uploading,
  ) => {
    if (
      typeof onUploadingChange ===
      "function"
    ) {
      onUploadingChange(uploading);
    }
  };

  const uploadCoverFile = async (
    file,
  ) => {
    if (!file) {
      return;
    }

    if (!isImageFile(file)) {
      setError(
        "Please drop a valid image file.",
      );

      return;
    }

    try {
      setError("");
      setCoverUploading(true);
      setCoverProgress(0);
      setParentUploading(true);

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
      setParentUploading(false);
    }
  };

  const uploadScreenshotFiles =
    async (selectedFiles) => {
      const imageFiles =
        Array.from(
          selectedFiles || [],
        ).filter(isImageFile);

      if (imageFiles.length === 0) {
        setError(
          "Please select valid image files.",
        );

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
        imageFiles.slice(
          0,
          remainingSlots,
        );

      if (
        imageFiles.length >
        remainingSlots
      ) {
        setError(
          `Only ${remainingSlots} more screenshot(s) can be added.`,
        );
      } else {
        setError("");
      }

      let updatedScreenshots = [
        ...screenshots,
      ];

      try {
        setScreenshotsUploading(
          true,
        );

        setParentUploading(true);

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

          updatedScreenshots = [
            ...updatedScreenshots,
            uploadedImage,
          ];

          /*
           * Update after each successful
           * upload. If a later file fails,
           * successful uploads remain in
           * the form.
           */
          onScreenshotsChange(
            updatedScreenshots,
          );
        }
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
        setParentUploading(false);
      }
    };

  const handleCoverInputChange = (
    event,
  ) => {
    const file =
      event.target.files?.[0];

    event.target.value = "";

    uploadCoverFile(file);
  };

  const handleScreenshotsInputChange =
    (event) => {
      const files =
        event.target.files;

      event.target.value = "";

      uploadScreenshotFiles(files);
    };

  const preventFileDragDefaults = (
    event,
  ) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleCoverDrop = (
    event,
  ) => {
    preventFileDragDefaults(event);
    setCoverDragActive(false);

    if (
      disabled ||
      coverUploading ||
      screenshotsUploading
    ) {
      return;
    }

    const imageFile =
      Array.from(
        event.dataTransfer.files ||
          [],
      ).find(isImageFile);

    uploadCoverFile(imageFile);
  };

  const handleScreenshotsDrop = (
    event,
  ) => {
    preventFileDragDefaults(event);
    setScreenshotsDragActive(
      false,
    );

    if (
      disabled ||
      coverUploading ||
      screenshotsUploading
    ) {
      return;
    }

    uploadScreenshotFiles(
      event.dataTransfer.files,
    );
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

  const moveScreenshot = (
    fromIndex,
    toIndex,
  ) => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >=
        screenshots.length ||
      toIndex >= screenshots.length
    ) {
      return;
    }

    const reorderedScreenshots = [
      ...screenshots,
    ];

    const [movedScreenshot] =
      reorderedScreenshots.splice(
        fromIndex,
        1,
      );

    reorderedScreenshots.splice(
      toIndex,
      0,
      movedScreenshot,
    );

    onScreenshotsChange(
      reorderedScreenshots,
    );
  };

  const handleScreenshotDragStart = (
    event,
    screenshotIndex,
  ) => {
    setDraggedScreenshotIndex(
      screenshotIndex,
    );

    event.dataTransfer.effectAllowed =
      "move";

    event.dataTransfer.setData(
      "text/plain",
      String(screenshotIndex),
    );
  };

  const handleScreenshotCardDrop = (
    event,
    targetIndex,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    const transferredIndex =
      Number(
        event.dataTransfer.getData(
          "text/plain",
        ),
      );

    const sourceIndex =
      Number.isInteger(
        draggedScreenshotIndex,
      )
        ? draggedScreenshotIndex
        : transferredIndex;

    moveScreenshot(
      sourceIndex,
      targetIndex,
    );

    setDraggedScreenshotIndex(null);
    setScreenshotDropIndex(null);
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
          onChange={
            handleCoverInputChange
          }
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
            <div
              onDragEnter={(event) => {
                preventFileDragDefaults(
                  event,
                );

                setCoverDragActive(
                  true,
                );
              }}
              onDragOver={
                preventFileDragDefaults
              }
              onDragLeave={(event) => {
                preventFileDragDefaults(
                  event,
                );

                setCoverDragActive(
                  false,
                );
              }}
              onDrop={handleCoverDrop}
              className={`overflow-hidden rounded-2xl border bg-white/[0.03] transition ${
                coverDragActive
                  ? "border-brand-300 ring-2 ring-brand-400/20"
                  : "border-white/10"
              }`}
            >
              <div className="relative aspect-video overflow-hidden bg-ink-900">
                <img
                  src={coverImage.url}
                  alt="Project cover preview"
                  className="h-full w-full object-cover"
                />

                {coverDragActive && (
                  <div className="absolute inset-0 grid place-items-center bg-ink-950/85 p-6 text-center backdrop-blur-sm">
                    <div>
                      <FiUploadCloud className="mx-auto text-4xl text-brand-300" />

                      <p className="mt-3 font-semibold text-white">
                        Drop to replace
                        cover
                      </p>
                    </div>
                  </div>
                )}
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
              onDragEnter={(event) => {
                preventFileDragDefaults(
                  event,
                );

                setCoverDragActive(
                  true,
                );
              }}
              onDragOver={
                preventFileDragDefaults
              }
              onDragLeave={(event) => {
                preventFileDragDefaults(
                  event,
                );

                setCoverDragActive(
                  false,
                );
              }}
              onDrop={handleCoverDrop}
              disabled={uploadDisabled}
              className={`focus-ring grid min-h-52 w-full place-items-center rounded-2xl border border-dashed p-6 text-center transition disabled:cursor-not-allowed disabled:opacity-40 ${
                coverDragActive
                  ? "border-brand-300 bg-brand-400/[0.08] ring-2 ring-brand-400/20"
                  : "border-white/15 bg-white/[0.025] hover:border-brand-400/40 hover:bg-brand-400/[0.04]"
              }`}
            >
              <span>
                <FiUploadCloud className="mx-auto text-4xl text-brand-300" />

                <span className="mt-4 block font-semibold text-slate-200">
                  Drop cover image here
                </span>

                <span className="mt-2 block text-sm text-slate-500">
                  Or click to browse. JPG,
                  PNG, WebP or GIF, maximum
                  10 MB.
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
              handleScreenshotsInputChange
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

        {!screenshotsUploading && (
          <button
            type="button"
            onClick={() =>
              screenshotsInputRef.current?.click()
            }
            onDragEnter={(event) => {
              preventFileDragDefaults(
                event,
              );

              setScreenshotsDragActive(
                true,
              );
            }}
            onDragOver={
              preventFileDragDefaults
            }
            onDragLeave={(event) => {
              preventFileDragDefaults(
                event,
              );

              setScreenshotsDragActive(
                false,
              );
            }}
            onDrop={
              handleScreenshotsDrop
            }
            disabled={
              uploadDisabled ||
              screenshots.length >=
                MAX_SCREENSHOTS
            }
            className={`focus-ring mb-5 grid min-h-32 w-full place-items-center rounded-2xl border border-dashed p-5 text-center transition disabled:cursor-not-allowed disabled:opacity-40 ${
              screenshotsDragActive
                ? "border-brand-300 bg-brand-400/[0.08] ring-2 ring-brand-400/20"
                : "border-white/15 bg-white/[0.025] hover:border-brand-400/40"
            }`}
          >
            <span>
              <FiImage className="mx-auto text-3xl text-brand-300" />

              <span className="mt-3 block font-medium text-slate-200">
                Drop multiple screenshots
                here
              </span>

              <span className="mt-1 block text-sm text-slate-500">
                Or click to select files
              </span>
            </span>
          </button>
        )}

        {screenshots.length > 0 && (
          <>
            <div className="mb-4 rounded-xl border border-white/10 bg-white/[0.025] p-3 text-xs leading-6 text-slate-500">
              Drag screenshot cards to
              reorder them, or use the left
              and right arrow buttons. Save
              the project to persist the new
              order.
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {screenshots.map(
                (
                  screenshot,
                  screenshotIndex,
                ) => {
                  const isDropTarget =
                    screenshotDropIndex ===
                      screenshotIndex &&
                    draggedScreenshotIndex !==
                      screenshotIndex;

                  return (
                    <article
                      key={`${screenshot.publicId || screenshot.url}-${screenshotIndex}`}
                      draggable={
                        !uploadDisabled
                      }
                      onDragStart={(
                        event,
                      ) =>
                        handleScreenshotDragStart(
                          event,
                          screenshotIndex,
                        )
                      }
                      onDragEnd={() => {
                        setDraggedScreenshotIndex(
                          null,
                        );

                        setScreenshotDropIndex(
                          null,
                        );
                      }}
                      onDragOver={(event) => {
                        event.preventDefault();

                        event.dataTransfer.dropEffect =
                          "move";

                        setScreenshotDropIndex(
                          screenshotIndex,
                        );
                      }}
                      onDragLeave={() => {
                        if (
                          screenshotDropIndex ===
                          screenshotIndex
                        ) {
                          setScreenshotDropIndex(
                            null,
                          );
                        }
                      }}
                      onDrop={(event) =>
                        handleScreenshotCardDrop(
                          event,
                          screenshotIndex,
                        )
                      }
                      className={`group overflow-hidden rounded-2xl border bg-white/[0.03] transition ${
                        isDropTarget
                          ? "scale-[1.02] border-brand-300 ring-2 ring-brand-400/20"
                          : "border-white/10"
                      } ${
                        draggedScreenshotIndex ===
                        screenshotIndex
                          ? "opacity-40"
                          : ""
                      }`}
                    >
                      <div className="relative aspect-video overflow-hidden bg-ink-900">
                        <img
                          src={
                            screenshot.url
                          }
                          alt={`Project screenshot ${screenshotIndex + 1}`}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                        />

                        <div className="absolute left-3 top-3 flex items-center gap-2">
                          <span className="rounded-full bg-ink-950/85 px-2.5 py-1 text-xs font-semibold text-slate-200 backdrop-blur">
                            {screenshotIndex +
                              1}
                          </span>

                          <span className="grid h-8 w-8 cursor-grab place-items-center rounded-lg border border-white/10 bg-ink-950/85 text-slate-300 backdrop-blur active:cursor-grabbing">
                            <FiMove />
                          </span>
                        </div>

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

                      <div className="flex items-center justify-between gap-3 p-3">
                        <p className="min-w-0 truncate text-xs text-slate-500">
                          {screenshot.originalName ||
                            screenshot.publicId ||
                            "Screenshot"}
                        </p>

                        <div className="flex shrink-0 gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              moveScreenshot(
                                screenshotIndex,
                                screenshotIndex -
                                  1,
                              )
                            }
                            disabled={
                              uploadDisabled ||
                              screenshotIndex ===
                                0
                            }
                            aria-label={`Move screenshot ${screenshotIndex + 1} left`}
                            className="focus-ring grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <FiArrowLeft />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              moveScreenshot(
                                screenshotIndex,
                                screenshotIndex +
                                  1,
                              )
                            }
                            disabled={
                              uploadDisabled ||
                              screenshotIndex ===
                                screenshots.length -
                                  1
                            }
                            aria-label={`Move screenshot ${screenshotIndex + 1} right`}
                            className="focus-ring grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <FiArrowRight />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                },
              )}
            </div>
          </>
        )}
      </section>

      <p className="text-xs leading-6 text-slate-600">
        Removing media from this form
        removes its Firestore reference
        after saving. It does not
        permanently delete the asset from
        Cloudinary.
      </p>
    </div>
  );
}

export default MediaUploader;