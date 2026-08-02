import { motion } from "framer-motion";

import {
  useMemo,
  useState,
} from "react";

import {
  FiBriefcase,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiMaximize2,
  FiPlay,
  FiSmartphone,
  FiX,
} from "react-icons/fi";

import ProjectLightbox from "./ProjectLightbox";
import ProjectVisual from "./ProjectVisual";

function ProjectModal({
  project,
  onClose,
}) {
  const [
    lightboxIndex,
    setLightboxIndex,
  ] = useState(null);

  const responsibilities =
    Array.isArray(
      project.responsibilities,
    )
      ? project.responsibilities
      : [];

  const features =
    Array.isArray(project.features)
      ? project.features
      : [];

  const technologies =
    Array.isArray(
      project.technologies,
    )
      ? project.technologies
      : [];

  const screenshots =
    Array.isArray(
      project.screenshots,
    )
      ? project.screenshots.filter(
          (screenshot) =>
            screenshot?.url,
        )
      : [];

  const galleryImages =
    useMemo(() => {
      const possibleImages = [
        project.coverImage,
        ...screenshots,
      ].filter(
        (image) => image?.url,
      );

      const usedUrls =
        new Set();

      return possibleImages.filter(
        (image) => {
          if (
            usedUrls.has(image.url)
          ) {
            return false;
          }

          usedUrls.add(image.url);

          return true;
        },
      );
    }, [
      project.coverImage,
      screenshots,
    ]);

  const hasLinks = Boolean(
    project.github ||
      project.live ||
      project.video ||
      project.playStore,
  );

  const openImage = (imageUrl) => {
    const imageIndex =
      galleryImages.findIndex(
        (image) =>
          image.url === imageUrl,
      );

    if (imageIndex >= 0) {
      setLightboxIndex(
        imageIndex,
      );
    }
  };

  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        onMouseDown={(event) => {
          if (
            event.target ===
            event.currentTarget
          ) {
            onClose();
          }
        }}
      >
        <motion.article
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 20,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
            y: 20,
          }}
          transition={{
            duration: 0.25,
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="glass-panel max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl"
        >
          <div className="relative overflow-hidden border-b border-white/10">
            <ProjectVisual
              project={project}
              large
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="focus-ring absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-ink-950/80 text-xl text-white backdrop-blur transition hover:border-brand-400/40 hover:text-brand-300"
            >
              <FiX />
            </button>

            {galleryImages.length >
              0 && (
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(0);
                }}
                className="focus-ring absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-ink-950/80 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:border-brand-400/40 hover:text-brand-300"
              >
                <FiMaximize2 />

                View Gallery
              </button>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
                  {project.category}
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl"
                >
                  {project.title}
                </h3>
              </div>

              {project.role && (
                <div className="flex max-w-sm items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
                  <FiBriefcase className="mt-1 shrink-0 text-brand-300" />

                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-slate-500">
                      My Role
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-200">
                      {project.role}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {project.description && (
              <p className="mt-6 whitespace-pre-line text-base leading-8 text-slate-300">
                {project.description}
              </p>
            )}

            {(responsibilities.length >
              0 ||
              features.length > 0) && (
              <div className="mt-9 grid gap-8 md:grid-cols-2">
                {responsibilities.length >
                  0 && (
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Responsibilities
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {responsibilities.map(
                        (
                          responsibility,
                          index,
                        ) => (
                          <li
                            key={`${responsibility}-${index}`}
                            className="flex gap-3 text-sm leading-6 text-slate-300"
                          >
                            <FiCheck className="mt-1 shrink-0 text-brand-300" />

                            <span>
                              {
                                responsibility
                              }
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}

                {features.length > 0 && (
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Key Features
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {features.map(
                        (
                          feature,
                          index,
                        ) => (
                          <li
                            key={`${feature}-${index}`}
                            className="flex gap-3 text-sm leading-6 text-slate-300"
                          >
                            <FiCheck className="mt-1 shrink-0 text-accent-300" />

                            <span>
                              {feature}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {technologies.length >
              0 && (
              <div className="mt-9">
                <h4 className="font-display text-lg font-semibold text-white">
                  Technologies
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {technologies.map(
                    (
                      technology,
                      index,
                    ) => (
                      <span
                        key={`${technology}-${index}`}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300"
                      >
                        {technology}
                      </span>
                    ),
                  )}
                </div>
              </div>
            )}

            {screenshots.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
                    Gallery
                  </p>

                  <h4 className="mt-2 font-display text-2xl font-semibold text-white">
                    Project Screenshots
                  </h4>

                  <p className="mt-2 text-sm text-slate-500">
                    Select an image to open
                    the full-screen gallery.
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {screenshots.map(
                    (
                      screenshot,
                      index,
                    ) => (
                      <button
                        key={`${screenshot.publicId || screenshot.url}-${index}`}
                        type="button"
                        onClick={() =>
                          openImage(
                            screenshot.url,
                          )
                        }
                        className="focus-ring group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left"
                      >
                        <div className="aspect-video overflow-hidden bg-ink-900">
                          <img
                            src={
                              screenshot.url
                            }
                            alt={`${project.title} screenshot ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        </div>

                        <div className="absolute inset-0 grid place-items-center bg-ink-950/0 transition group-hover:bg-ink-950/45">
                          <span className="grid h-12 w-12 scale-90 place-items-center rounded-2xl border border-white/15 bg-ink-950/80 text-xl text-white opacity-0 backdrop-blur transition group-hover:scale-100 group-hover:opacity-100">
                            <FiMaximize2 />
                          </span>
                        </div>
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}

            {hasLinks && (
              <div className="mt-9 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-semibold text-white transition hover:border-brand-400/35 hover:text-brand-300"
                  >
                    <FiGithub />

                    Source Code
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand-400 px-4 py-2.5 font-semibold text-ink-950"
                  >
                    <FiExternalLink />

                    Play Project
                  </a>
                )}

                {project.playStore && (
                  <a
                    href={
                      project.playStore
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] px-4 py-2.5 font-semibold text-emerald-300"
                  >
                    <FiSmartphone />

                    Play Store
                  </a>
                )}

                {project.video && (
                  <a
                    href={project.video}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl border border-accent-400/30 bg-accent-500/10 px-4 py-2.5 font-semibold text-accent-300"
                  >
                    <FiPlay />

                    Gameplay Video
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.article>
      </motion.div>

      {lightboxIndex !== null && (
        <ProjectLightbox
          images={galleryImages}
          initialIndex={
            lightboxIndex
          }
          projectTitle={
            project.title
          }
          onClose={() => {
            setLightboxIndex(null);
          }}
        />
      )}
    </>
  );
}

export default ProjectModal;