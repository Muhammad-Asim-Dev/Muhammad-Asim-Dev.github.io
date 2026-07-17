import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { projects } from "../data/portfolioData";

import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionTitle from "./SectionTitle";

function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const [
    selectedProject,
    setSelectedProject,
  ] = useState(null);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        projects.map(
          (project) =>
            project.category,
        ),
      ),
    ];
  }, []);

  const filteredProjects =
    useMemo(() => {
      if (activeCategory === "All") {
        return projects;
      }

      return projects.filter(
        (project) =>
          project.category ===
          activeCategory,
      );
    }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const handleKeyDown = (
      event,
    ) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow =
      "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        "";

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-y border-white/5 bg-white/[0.015] py-24"
    >
      <div className="container-shell">
        <SectionTitle
          eyebrow="Featured Projects"
          title="Unity projects built for mobile, WebGL, gameplay, and backend systems."
          description="Select a project to view its complete details, technologies, and implemented features."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map(
            (category) => {
              const isActive =
                activeCategory ===
                category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(
                      category,
                    );
                  }}
                  className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-brand-400 text-ink-950"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:border-brand-400/30 hover:text-brand-300"
                  }`}
                >
                  {category}
                </button>
              );
            },
          )}
        </div>

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(
              (project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  onOpen={
                    setSelectedProject
                  }
                />
              ),
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => {
              setSelectedProject(
                null,
              );
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;