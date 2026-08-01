import { motion } from "framer-motion";

import {
  FiArrowUpRight,
} from "react-icons/fi";

import ProjectVisual from "./ProjectVisual";

function ProjectCard({
  project,
  index,
  onOpen,
}) {
  const technologies =
    Array.isArray(
      project.technologies,
    )
      ? project.technologies
      : [];

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 28,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.96,
      }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
      }}
      className="group glass-panel overflow-hidden rounded-3xl"
    >
      <button
        type="button"
        onClick={() =>
          onOpen(project)
        }
        className="focus-ring block h-full w-full text-left"
        aria-label={`Open details for ${project.title}`}
      >
        <div className="overflow-hidden border-b border-white/10">
          <div className="transition duration-500 group-hover:scale-[1.035]">
            <ProjectVisual
              project={project}
            />
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
                {project.category}
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {project.title}
              </h3>
            </div>

            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-lg text-slate-300 transition duration-300 group-hover:border-brand-400/40 group-hover:bg-brand-400/10 group-hover:text-brand-300">
              <FiArrowUpRight />
            </span>
          </div>

          <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-400 sm:text-base">
            {project.summary}
          </p>

          {technologies.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {technologies
                .slice(0, 4)
                .map(
                  (
                    technology,
                    technologyIndex,
                  ) => (
                    <span
                      key={`${technology}-${technologyIndex}`}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {technology}
                    </span>
                  ),
                )}
            </div>
          )}
        </div>
      </button>
    </motion.article>
  );
}

export default ProjectCard;