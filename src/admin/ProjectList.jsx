import {
  FiArrowDown,
  FiArrowUp,
  FiCopy,
  FiEdit2,
  FiEye,
  FiEyeOff,
  FiFolder,
  FiTrash2,
} from "react-icons/fi";

function ProjectList({
  projects,
  loading,

  deletingId,
  publishingId,
  duplicatingId,

  reordering,
  orderingEnabled,

  emptyTitle,
  emptyDescription,

  onEdit,
  onDelete,
  onDuplicate,
  onMove,
  onTogglePublished,
}) {
  if (loading) {
    return (
      <section className="glass-panel grid min-h-72 place-items-center rounded-3xl">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-brand-400" />

          <p className="mt-4 text-sm text-slate-400">
            Loading projects...
          </p>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return (
      <section className="glass-panel grid min-h-72 place-items-center rounded-3xl p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-brand-400/25 bg-brand-400/10 text-2xl text-brand-300">
            <FiFolder />
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold text-white">
            {emptyTitle ||
              "No projects found"}
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
            {emptyDescription ||
              "Create your first portfolio project."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="glass-panel overflow-hidden rounded-3xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1080px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.025] text-xs uppercase tracking-[0.14em] text-slate-500">
              <th className="px-6 py-4">
                Order
              </th>

              <th className="px-6 py-4">
                Project
              </th>

              <th className="px-6 py-4">
                Category
              </th>

              <th className="px-6 py-4">
                Status
              </th>

              <th className="px-6 py-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {projects.map(
              (project, index) => {
                const isDeleting =
                  deletingId ===
                  project.id;

                const isPublishing =
                  publishingId ===
                  project.id;

                const isDuplicating =
                  duplicatingId ===
                  project.id;

                const actionDisabled =
                  isDeleting ||
                  isPublishing ||
                  isDuplicating ||
                  reordering;

                return (
                  <tr
                    key={project.id}
                    className="border-b border-white/[0.07] last:border-b-0 hover:bg-white/[0.025]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <span className="min-w-8 text-center font-display text-sm font-semibold text-slate-400">
                          {Number(
                            project.order ??
                              index,
                          ) + 1}
                        </span>

                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              onMove(
                                project.id,
                                -1,
                              )
                            }
                            disabled={
                              !orderingEnabled ||
                              reordering ||
                              index === 0
                            }
                            title={
                              orderingEnabled
                                ? "Move project up"
                                : "Clear filters to reorder"
                            }
                            aria-label={`Move ${project.title} up`}
                            className="focus-ring grid h-7 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-xs text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <FiArrowUp />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onMove(
                                project.id,
                                1,
                              )
                            }
                            disabled={
                              !orderingEnabled ||
                              reordering ||
                              index ===
                                projects.length -
                                  1
                            }
                            title={
                              orderingEnabled
                                ? "Move project down"
                                : "Clear filters to reorder"
                            }
                            aria-label={`Move ${project.title} down`}
                            className="focus-ring grid h-7 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-xs text-slate-400 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-25"
                          >
                            <FiArrowDown />
                          </button>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex max-w-md items-center gap-4">
                        <div className="h-14 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                          {project
                            .coverImage
                            ?.url ? (
                            <img
                              src={
                                project
                                  .coverImage
                                  .url
                              }
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="grid h-full place-items-center text-brand-300">
                              <FiFolder />
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-display font-semibold text-white">
                            {
                              project.title
                            }
                          </p>

                          <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-500">
                            {
                              project.summary
                            }
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-full border border-brand-400/20 bg-brand-400/[0.07] px-3 py-1.5 text-xs font-semibold text-brand-300">
                        {
                          project.category
                        }
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                          project.published
                            ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300"
                            : "border-amber-400/20 bg-amber-400/[0.07] text-amber-200"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            project.published
                              ? "bg-emerald-400"
                              : "bg-amber-300"
                          }`}
                        />

                        {project.published
                          ? "Published"
                          : "Draft"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onTogglePublished(
                              project,
                            )
                          }
                          disabled={
                            actionDisabled
                          }
                          title={
                            project.published
                              ? "Unpublish project"
                              : "Publish project"
                          }
                          aria-label={
                            project.published
                              ? `Unpublish ${project.title}`
                              : `Publish ${project.title}`
                          }
                          className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {isPublishing ? (
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-500 border-t-brand-300" />
                          ) : project.published ? (
                            <FiEyeOff />
                          ) : (
                            <FiEye />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onDuplicate(
                              project,
                            )
                          }
                          disabled={
                            actionDisabled
                          }
                          title="Duplicate as draft"
                          aria-label={`Duplicate ${project.title}`}
                          className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {isDuplicating ? (
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-500 border-t-cyan-300" />
                          ) : (
                            <FiCopy />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onEdit(project)
                          }
                          disabled={
                            actionDisabled
                          }
                          title="Edit project"
                          aria-label={`Edit ${project.title}`}
                          className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-accent-400/30 hover:text-accent-300 disabled:opacity-40"
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onDelete(project)
                          }
                          disabled={
                            actionDisabled
                          }
                          title="Delete project"
                          aria-label={`Delete ${project.title}`}
                          className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-red-400/15 bg-red-400/[0.05] text-red-300 transition hover:border-red-400/35 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {isDeleting ? (
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-400/30 border-t-red-300" />
                          ) : (
                            <FiTrash2 />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              },
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ProjectList;