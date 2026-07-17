import { motion } from "framer-motion";

import {
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiPlay,
  FiX,
} from "react-icons/fi";

import ProjectVisual from "./ProjectVisual";

function ProjectModal({
  project,
  onClose,
}) {
  return (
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
        className="glass-panel max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl"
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
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">
            {project.category}
          </p>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl"
          >
            {project.title}
          </h3>

          <p className="mt-5 text-base leading-8 text-slate-300">
            {project.description}
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_0.7fr]">
            <div>
              <h4 className="font-display text-lg font-semibold text-white">
                Key Features
              </h4>

              <ul className="mt-4 space-y-3">
                {project.features.map(
                  (feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 text-sm leading-6 text-slate-300"
                    >
                      <FiCheck className="mt-1 shrink-0 text-brand-300" />

                      <span>{feature}</span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold text-white">
                Technologies
              </h4>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300"
                    >
                      {technology}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {(project.github ||
            project.live ||
            project.video) && (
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

          {!project.github &&
            !project.live &&
            !project.video && (
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-slate-500">
                Add GitHub, gameplay video or
                published game links inside
                portfolioData.js to display
                project buttons here.
              </div>
            )}
        </div>
      </motion.article>
    </motion.div>
  );
}

export default ProjectModal;