import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  createPortal,
} from "react-dom";

import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

function ProjectLightbox({
  images,
  initialIndex = 0,
  projectTitle,
  onClose,
}) {
  const closeButtonRef =
    useRef(null);

  const validImages =
    Array.isArray(images)
      ? images.filter(
          (image) => image?.url,
        )
      : [];

  const safeInitialIndex =
    Math.min(
      Math.max(initialIndex, 0),
      Math.max(
        validImages.length - 1,
        0,
      ),
    );

  const [
    activeIndex,
    setActiveIndex,
  ] = useState(safeInitialIndex);

  useEffect(() => {
    setActiveIndex(
      safeInitialIndex,
    );
  }, [safeInitialIndex]);

  useEffect(() => {
    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (
      event,
    ) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (
        event.key === "ArrowLeft"
      ) {
        setActiveIndex(
          (currentIndex) =>
            currentIndex === 0
              ? validImages.length - 1
              : currentIndex - 1,
        );
      }

      if (
        event.key === "ArrowRight"
      ) {
        setActiveIndex(
          (currentIndex) =>
            currentIndex ===
            validImages.length - 1
              ? 0
              : currentIndex + 1,
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    onClose,
    validImages.length,
  ]);

  if (validImages.length === 0) {
    return null;
  }

  const activeImage =
    validImages[activeIndex];

  const goPrevious = () => {
    setActiveIndex(
      (currentIndex) =>
        currentIndex === 0
          ? validImages.length - 1
          : currentIndex - 1,
    );
  };

  const goNext = () => {
    setActiveIndex(
      (currentIndex) =>
        currentIndex ===
        validImages.length - 1
          ? 0
          : currentIndex + 1,
    );
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} image gallery`}
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[200] flex flex-col bg-black/95 backdrop-blur-xl"
    >
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-display font-semibold text-white">
            {projectTitle}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {activeIndex + 1} of{" "}
            {validImages.length}
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image gallery"
          className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-xl text-white transition hover:border-brand-400/40 hover:text-brand-300"
        >
          <FiX />
        </button>
      </header>

      <div className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-6">
        {validImages.length > 1 && (
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous image"
            className="focus-ring absolute left-3 z-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-black/65 text-2xl text-white backdrop-blur transition hover:border-brand-400/40 hover:text-brand-300 sm:left-6 sm:h-14 sm:w-14"
          >
            <FiChevronLeft />
          </button>
        )}

        <img
          src={activeImage.url}
          alt={`${projectTitle} gallery image ${activeIndex + 1}`}
          className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
        />

        {validImages.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="focus-ring absolute right-3 z-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-black/65 text-2xl text-white backdrop-blur transition hover:border-brand-400/40 hover:text-brand-300 sm:right-6 sm:h-14 sm:w-14"
          >
            <FiChevronRight />
          </button>
        )}
      </div>

      {validImages.length > 1 && (
        <footer className="border-t border-white/10 bg-black/40 p-3 sm:p-4">
          <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto pb-1">
            {validImages.map(
              (image, imageIndex) => (
                <button
                  key={`${image.publicId || image.url}-${imageIndex}`}
                  type="button"
                  onClick={() => {
                    setActiveIndex(
                      imageIndex,
                    );
                  }}
                  aria-label={`Open image ${imageIndex + 1}`}
                  className={`focus-ring h-16 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-32 ${
                    imageIndex ===
                    activeIndex
                      ? "border-brand-300"
                      : "border-transparent opacity-55 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ),
            )}
          </div>
        </footer>
      )}
    </div>,
    document.body,
  );
}

export default ProjectLightbox;