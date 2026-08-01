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
} from "react-icons/fi";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";

import {
  createProject,
  deleteProject,
  setProjectPublished,
  subscribeToProjects,
  updateProject,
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

        <ProjectList
          projects={projects}
          loading={loading}
          deletingId={deletingId}
          publishingId={
            publishingId
          }
          onEdit={openEditForm}
          onDelete={
            handleDeleteProject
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