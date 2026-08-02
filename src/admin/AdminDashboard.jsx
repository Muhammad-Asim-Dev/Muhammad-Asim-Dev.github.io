import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiCheckCircle,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiLogOut,
  FiPlus,
  FiSearch,
  FiSettings,
  FiX,
} from "react-icons/fi";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";

import {
  createProject,
  deleteProject,
  duplicateProject,
  setProjectPublished,
  subscribeToProjects,
  updateProject,
  updateProjectOrder,
} from "../services/projectService";

import ProjectForm from "./ProjectForm";
import ProjectList from "./ProjectList";

function AdminDashboard() {
  const navigate = useNavigate();

  const { user, logout } =
    useAuth();

  const [projects, setProjects] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [loadError, setLoadError] =
    useState("");

  const [formOpen, setFormOpen] =
    useState(false);

  const [
    editingProject,
    setEditingProject,
  ] = useState(null);

  const [saving, setSaving] =
    useState(false);

  const [deletingId, setDeletingId] =
    useState("");

  const [
    publishingId,
    setPublishingId,
  ] = useState("");

  const [notice, setNotice] =
    useState(null);

    const [
  searchTerm,
  setSearchTerm,
] = useState("");

const [
  categoryFilter,
  setCategoryFilter,
] = useState("All");

const [
  statusFilter,
  setStatusFilter,
] = useState("All");

const [
  duplicatingId,
  setDuplicatingId,
] = useState("");

const [
  reordering,
  setReordering,
] = useState(false);

  useEffect(() => {
    const unsubscribe =
      subscribeToProjects(
        (loadedProjects) => {
          setProjects(loadedProjects);
          setLoading(false);
          setLoadError("");
        },

        (error) => {
          setLoading(false);

          setLoadError(
            error?.code ===
              "permission-denied"
              ? "Firestore denied access. Check your authentication and Firestore security rules."
              : "Unable to load projects from Firestore.",
          );
        },
      );

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const timeoutId =
      window.setTimeout(() => {
        setNotice(null);
      }, 3500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [notice]);

  const statistics = useMemo(() => {
    const published =
      projects.filter(
        (project) =>
          project.published,
      ).length;

    return {
      total: projects.length,
      published,
      drafts:
        projects.length - published,
    };
  }, [projects]);

  const categories = useMemo(() => {
  return [
    "All",

    ...Array.from(
      new Set(
        projects
          .map(
            (project) =>
              project.category,
          )
          .filter(Boolean),
      ),
    ).sort((first, second) =>
      first.localeCompare(second),
    ),
  ];
}, [projects]);

const hasActiveFilters =
  searchTerm.trim() !== "" ||
  categoryFilter !== "All" ||
  statusFilter !== "All";

const filteredProjects =
  useMemo(() => {
    const normalizedSearch =
      searchTerm
        .trim()
        .toLowerCase();

    return projects.filter(
      (project) => {
        const matchesCategory =
          categoryFilter === "All" ||
          project.category ===
            categoryFilter;

        const matchesStatus =
          statusFilter === "All" ||
          (statusFilter ===
            "Published" &&
            project.published) ||
          (statusFilter ===
            "Draft" &&
            !project.published);

        const searchableText = [
          project.title,
          project.category,
          project.summary,
          project.description,
          project.role,

          ...(Array.isArray(
            project.technologies,
          )
            ? project.technologies
            : []),

          ...(Array.isArray(
            project.features,
          )
            ? project.features
            : []),

          ...(Array.isArray(
            project.responsibilities,
          )
            ? project.responsibilities
            : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          !normalizedSearch ||
          searchableText.includes(
            normalizedSearch,
          );

        return (
          matchesCategory &&
          matchesStatus &&
          matchesSearch
        );
      },
    );
  }, [
    projects,
    searchTerm,
    categoryFilter,
    statusFilter,
  ]);

  const showNotice = (
    type,
    message,
  ) => {
    setNotice({
      type,
      message,
    });
  };

  const openCreateForm = () => {
    setEditingProject(null);
    setFormOpen(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const openEditForm = (project) => {
    setEditingProject(project);
    setFormOpen(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const closeForm = () => {
    if (saving) {
      return;
    }

    setFormOpen(false);
    setEditingProject(null);
  };

  const handleSaveProject = async (
    projectData,
  ) => {
    try {
      setSaving(true);

      if (editingProject?.id) {
        await updateProject(
          editingProject.id,
          projectData,
        );

        showNotice(
          "success",
          "Project updated successfully.",
        );
      } else {
        await createProject(
          projectData,
        );

        showNotice(
          "success",
          "Project created successfully.",
        );
      }

      setFormOpen(false);
      setEditingProject(null);
    } catch (error) {
      console.error(
        "Unable to save project:",
        error,
      );

      showNotice(
        "error",
        error?.code ===
          "permission-denied"
          ? "Firestore denied the save operation. Check your security rules and admin UID."
          : "Unable to save the project.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (
    project,
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${project.title}" permanently?\n\nThis cannot be undone.`,
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(project.id);

      await deleteProject(project.id);

      if (
        editingProject?.id ===
        project.id
      ) {
        setEditingProject(null);
        setFormOpen(false);
      }

      showNotice(
        "success",
        "Project deleted successfully.",
      );
    } catch (error) {
      console.error(
        "Unable to delete project:",
        error,
      );

      showNotice(
        "error",
        "Unable to delete the project.",
      );
    } finally {
      setDeletingId("");
    }
  };

  const handleTogglePublished =
    async (project) => {
      try {
        setPublishingId(project.id);

        const newPublishedValue =
          !project.published;

        await setProjectPublished(
          project.id,
          newPublishedValue,
        );

        showNotice(
          "success",
          newPublishedValue
            ? "Project published."
            : "Project moved to draft.",
        );
      } catch (error) {
        console.error(
          "Unable to change project status:",
          error,
        );

        showNotice(
          "error",
          "Unable to update publishing status.",
        );
      } finally {
        setPublishingId("");
      }
    };

  const handleLogout = async () => {
    try {
      await logout();

      navigate("/admin/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Logout failed:",
        error,
      );

      showNotice(
        "error",
        "Unable to log out.",
      );
    }
  };

  const clearFilters = () => {
  setSearchTerm("");
  setCategoryFilter("All");
  setStatusFilter("All");
};

const handleDuplicateProject =
  async (project) => {
    try {
      setDuplicatingId(
        project.id,
      );

      const highestOrder =
        projects.reduce(
          (
            currentHighest,
            currentProject,
          ) => {
            const currentOrder =
              Number(
                currentProject.order,
              );

            return Number.isFinite(
              currentOrder,
            )
              ? Math.max(
                  currentHighest,
                  currentOrder,
                )
              : currentHighest;
          },
          -1,
        );

      await duplicateProject(
        project,
        highestOrder + 1,
      );

      showNotice(
        "success",
        `"${project.title}" duplicated as a draft.`,
      );
    } catch (error) {
      console.error(
        "Unable to duplicate project:",
        error,
      );

      showNotice(
        "error",
        "Unable to duplicate the project.",
      );
    } finally {
      setDuplicatingId("");
    }
  };

const handleMoveProject =
  async (
    projectId,
    direction,
  ) => {
    if (
      hasActiveFilters ||
      reordering
    ) {
      return;
    }

    const currentIndex =
      projects.findIndex(
        (project) =>
          project.id === projectId,
      );

    const targetIndex =
      currentIndex + direction;

    if (
      currentIndex < 0 ||
      targetIndex < 0 ||
      targetIndex >=
        projects.length
    ) {
      return;
    }

    const previousProjects = [
      ...projects,
    ];

    const reorderedProjects = [
      ...projects,
    ];

    const temporaryProject =
      reorderedProjects[
        currentIndex
      ];

    reorderedProjects[
      currentIndex
    ] =
      reorderedProjects[targetIndex];

    reorderedProjects[
      targetIndex
    ] = temporaryProject;

    const normalizedProjects =
      reorderedProjects.map(
        (project, index) => ({
          ...project,
          order: index,
        }),
      );

    try {
      setReordering(true);

      setProjects(
        normalizedProjects,
      );

      await updateProjectOrder(
        normalizedProjects,
      );

      showNotice(
        "success",
        "Project order updated.",
      );
    } catch (error) {
      console.error(
        "Unable to reorder projects:",
        error,
      );

      setProjects(
        previousProjects,
      );

      showNotice(
        "error",
        "Unable to update project order.",
      );
    } finally {
      setReordering(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-900/90 backdrop-blur-xl">
        <div className="container-shell flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              Portfolio CMS
            </p>

            <h1 className="mt-1 font-display text-xl font-semibold text-white">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
            >
              <FiExternalLink />
              <Link
  to="/admin/content"
  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-accent-400/20 bg-accent-500/[0.07] px-4 py-2.5 text-sm font-semibold text-accent-300 transition hover:border-accent-400/40"
>
  <FiSettings />

  Site Content
</Link>

              View Portfolio
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.07] px-4 py-2.5 text-sm font-semibold text-red-200 transition hover:border-red-400/40"
            >
              <FiLogOut />

              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container-shell py-8 sm:py-10">
        {notice && (
          <div
            className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              notice.type === "success"
                ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-200"
                : "border-red-400/20 bg-red-400/[0.07] text-red-200"
            }`}
          >
            {notice.type === "success" ? (
              <FiCheckCircle className="mt-0.5 shrink-0 text-lg" />
            ) : (
              <FiAlertCircle className="mt-0.5 shrink-0 text-lg" />
            )}

            <span>{notice.message}</span>
          </div>
        )}

        {loadError && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-200">
            <FiAlertCircle className="mt-0.5 shrink-0 text-lg" />

            <span>{loadError}</span>
          </div>
        )}

        {formOpen && (
          <div className="mb-8">
            <ProjectForm
              project={editingProject}
              saving={saving}
              onSubmit={
                handleSaveProject
              }
              onCancel={closeForm}
            />
          </div>
        )}

        <section className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Projects
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Logged in as{" "}
              <span className="text-slate-200">
                {user?.email}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-3 font-semibold text-ink-950 transition hover:-translate-y-0.5"
          >
            <FiPlus />

            Add Project
          </button>
        </section>

        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Total Projects
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-white">
                  {statistics.total}
                </p>
              </div>

              <FiFolder className="text-2xl text-brand-300" />
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Published
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-emerald-300">
                  {
                    statistics.published
                  }
                </p>
              </div>

              <FiExternalLink className="text-2xl text-emerald-300" />
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Drafts
                </p>

                <p className="mt-2 font-display text-3xl font-bold text-amber-200">
                  {statistics.drafts}
                </p>
              </div>

              <FiFileText className="text-2xl text-amber-200" />
            </div>
          </div>
        </section>

        <section className="glass-panel mb-6 rounded-3xl p-5">
  <div className="grid gap-4 lg:grid-cols-[1fr_220px_180px_auto]">
    <div>
      <label
        htmlFor="project-search"
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        Search projects
      </label>

      <div className="relative">
        <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

        <input
          id="project-search"
          type="search"
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(
              event.target.value,
            );
          }}
          placeholder="Search title, technology, role..."
          className="focus-ring w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-brand-400/50"
        />
      </div>
    </div>

    <div>
      <label
        htmlFor="category-filter"
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        Category
      </label>

      <select
        id="category-filter"
        value={categoryFilter}
        onChange={(event) => {
          setCategoryFilter(
            event.target.value,
          );
        }}
        className="focus-ring w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white outline-none transition focus:border-brand-400/50"
      >
        {categories.map(
          (category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ),
        )}
      </select>
    </div>

    <div>
      <label
        htmlFor="status-filter"
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        Status
      </label>

      <select
        id="status-filter"
        value={statusFilter}
        onChange={(event) => {
          setStatusFilter(
            event.target.value,
          );
        }}
        className="focus-ring w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white outline-none transition focus:border-brand-400/50"
      >
        <option value="All">
          All
        </option>

        <option value="Published">
          Published
        </option>

        <option value="Draft">
          Draft
        </option>
      </select>
    </div>

    <div className="flex items-end">
      <button
        type="button"
        onClick={clearFilters}
        disabled={
          !hasActiveFilters
        }
        className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <FiX />

        Clear
      </button>
    </div>
  </div>

  <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
    <p className="text-slate-400">
      Showing{" "}
      <span className="font-semibold text-white">
        {filteredProjects.length}
      </span>{" "}
      of{" "}
      <span className="font-semibold text-white">
        {projects.length}
      </span>{" "}
      projects
    </p>

    <p
      className={
        hasActiveFilters
          ? "text-amber-200"
          : "text-slate-500"
      }
    >
      {hasActiveFilters
        ? "Clear filters to change project order."
        : "Use arrows to control public display order."}
    </p>
  </div>
</section>

   <ProjectList
  projects={filteredProjects}
  loading={loading}

  deletingId={deletingId}
  publishingId={
    publishingId
  }
  duplicatingId={
    duplicatingId
  }

  reordering={reordering}
  orderingEnabled={
    !hasActiveFilters
  }

  emptyTitle={
    projects.length === 0
      ? "No Firestore projects yet"
      : "No matching projects"
  }

  emptyDescription={
    projects.length === 0
      ? "Press Add Project to create your first CMS-managed portfolio project."
      : "Change or clear the current search and filters."
  }

  onEdit={openEditForm}

  onDelete={
    handleDeleteProject
  }

  onDuplicate={
    handleDuplicateProject
  }

  onMove={
    handleMoveProject
  }

  onTogglePublished={
    handleTogglePublished
  }
/>
        
      </main>
    </div>
  );
}

export default AdminDashboard;