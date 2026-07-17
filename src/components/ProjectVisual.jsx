import {
  FiCloud,
  FiHome,
  FiPackage,
  FiSend,
  FiTarget,
  FiUsers,
} from "react-icons/fi";

const projectIcons = {
  hotel: FiHome,
  plane: FiSend,
  target: FiTarget,
  multiplayer: FiUsers,
  cloud: FiCloud,
  package: FiPackage,
};

function ProjectVisual({
  project,
  large = false,
}) {
  const Icon =
    projectIcons[project.icon] ||
    FiPackage;

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${project.visualStyle} ${
        large
          ? "min-h-[260px] sm:min-h-[380px]"
          : "aspect-video"
      }`}
    >
      <div className="absolute inset-0 bg-ink-950/25" />

      <div className="grid-background absolute inset-0 opacity-60" />

      <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-brand-400/20 blur-3xl" />

      <div className="absolute -bottom-20 -right-12 h-60 w-60 rounded-full bg-accent-500/20 blur-3xl" />

      <div className="absolute inset-0 grid place-items-center">
        <div
          className={`glass-panel grid place-items-center rounded-[2rem] border-brand-400/25 text-brand-300 shadow-2xl ${
            large
              ? "h-32 w-32 text-6xl sm:h-40 sm:w-40 sm:text-7xl"
              : "h-24 w-24 text-5xl"
          }`}
        >
          <Icon />
        </div>
      </div>

      <div className="absolute bottom-5 left-5 right-5">
        <span className="rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-300 backdrop-blur">
          {project.category}
        </span>
      </div>
    </div>
  );
}

export default ProjectVisual;