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

  const coverUrl =
    project.coverImage?.url || "";

  const visualStyle =
    project.visualStyle ||
    "from-cyan-500/20 to-violet-500/20";

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${visualStyle} ${
        large
          ? "min-h-[260px] sm:min-h-[420px]"
          : "aspect-video"
      }`}
    >
      {coverUrl ? (
        <>
          <img
            src={coverUrl}
            alt={`${project.title} cover`}
            loading={large ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
        </>
      ) : (
        <>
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
        </>
      )}

      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-white/15 bg-ink-950/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-300 backdrop-blur">
          {project.category}
        </span>

        {project.featured && (
          <span className="rounded-full border border-accent-400/25 bg-accent-500/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-300 backdrop-blur">
            Featured
          </span>
        )}
      </div>
    </div>
  );
}

export default ProjectVisual;