import {
  useEffect,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiSave,
  FiX,
} from "react-icons/fi";

import {
  validateProject,
} from "../utils/projectValidation";

import MediaUploader from "./MediaUploader";

const emptyForm = {
  title: "",
  category: "Unity Game",
  summary: "",
  description: "",
  role: "Unity Game Developer",

  responsibilitiesText: "",
  featuresText: "",
  technologiesText: "",

  github: "",
  live: "",
  video: "",
  playStore: "",

  published: false,
  featured: false,

  order: 0,

  icon: "package",

  visualStyle:
    "from-cyan-500/20 to-violet-500/20",

  coverImage: null,
  screenshots: [],
};

function arrayToTextarea(value) {
  return Array.isArray(value)
    ? value.join("\n")
    : "";
}

function textareaToArray(value) {
  if (typeof value !== "string") {
    return [];
  }

  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function createFormState(project) {
  if (!project) {
    return {
      ...emptyForm,
      screenshots: [],
    };
  }

  return {
    title: project.title || "",

    category:
      project.category ||
      "Unity Game",

    summary: project.summary || "",

    description:
      project.description || "",

    role:
      project.role ||
      "Unity Game Developer",

    responsibilitiesText:
      arrayToTextarea(
        project.responsibilities,
      ),

    featuresText:
      arrayToTextarea(
        project.features,
      ),

    technologiesText:
      arrayToTextarea(
        project.technologies,
      ),

    github: project.github || "",
    live: project.live || "",
    video: project.video || "",

    playStore:
      project.playStore || "",

    published: Boolean(
      project.published,
    ),

    featured: Boolean(
      project.featured,
    ),

    order: Number(
      project.order ?? 0,
    ),

    icon:
      project.icon || "package",

    visualStyle:
      project.visualStyle ||
      "from-cyan-500/20 to-violet-500/20",

    coverImage:
      project.coverImage || null,

    screenshots: Array.isArray(
      project.screenshots,
    )
      ? [...project.screenshots]
      : [],
  };
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
  error = "",
  min,
  max,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-300">
            *
          </span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        className={`focus-ring w-full rounded-xl border bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 ${
          error
            ? "border-red-400/50 focus:border-red-400"
            : "border-white/10 hover:border-white/20 focus:border-brand-400/50"
        }`}
      />

      {error && (
        <p className="mt-2 text-xs leading-5 text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  rows = 5,
  required = false,
  helperText = "",
  error = "",
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-300">
            *
          </span>
        )}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`focus-ring w-full resize-y rounded-xl border bg-white/5 px-4 py-3 leading-7 text-white outline-none transition placeholder:text-slate-600 ${
          error
            ? "border-red-400/50 focus:border-red-400"
            : "border-white/10 hover:border-white/20 focus:border-brand-400/50"
        }`}
      />

      {error ? (
        <p className="mt-2 text-xs leading-5 text-red-300">
          {error}
        </p>
      ) : (
        helperText && (
          <p className="mt-2 text-xs leading-5 text-slate-500">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

function ProjectForm({
  project,
  saving,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(
    createFormState(project),
  );

  const [error, setError] =
    useState("");

  const [
    fieldErrors,
    setFieldErrors,
  ] = useState({});

  const [
    mediaUploading,
    setMediaUploading,
  ] = useState(false);

  useEffect(() => {
    setForm(
      createFormState(project),
    );

    setError("");
    setFieldErrors({});
    setMediaUploading(false);
  }, [project]);

  const clearFieldError = (
    fieldName,
  ) => {
    setFieldErrors(
      (currentErrors) => {
        if (
          !currentErrors[fieldName]
        ) {
          return currentErrors;
        }

        return {
          ...currentErrors,
          [fieldName]: "",
        };
      },
    );
  };

  const handleChange = (event) => {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    const validationFieldMap = {
      technologiesText:
        "technologies",
    };

    const validationField =
      validationFieldMap[name] ||
      name;

    clearFieldError(
      validationField,
    );

    setError("");

    setForm((currentForm) => ({
      ...currentForm,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleCoverImageChange = (
    coverImage,
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      coverImage,
    }));

    clearFieldError(
      "coverImage",
    );

    setError("");
  };

  const handleScreenshotsChange = (
    screenshots,
  ) => {
    setForm((currentForm) => ({
      ...currentForm,

      screenshots: Array.isArray(
        screenshots,
      )
        ? screenshots
        : [],
    }));
  };

  const handleSubmit = async (
    event,
  ) => {
    event.preventDefault();

    if (mediaUploading) {
      setError(
        "Please wait for all media uploads to finish.",
      );

      return;
    }

    const projectData = {
      title: form.title.trim(),

      category:
        form.category.trim(),

      summary:
        form.summary.trim(),

      description:
        form.description.trim(),

      role: form.role.trim(),

      responsibilities:
        textareaToArray(
          form.responsibilitiesText,
        ),

      features:
        textareaToArray(
          form.featuresText,
        ),

      technologies:
        textareaToArray(
          form.technologiesText,
        ),

      github:
        form.github.trim(),

      live:
        form.live.trim(),

      video:
        form.video.trim(),

      playStore:
        form.playStore.trim(),

      published:
        form.published,

      featured:
        form.featured,

      order: Number(form.order),

      icon:
        form.icon.trim() ||
        "package",

      visualStyle:
        form.visualStyle.trim() ||
        "from-cyan-500/20 to-violet-500/20",

      coverImage:
        form.coverImage,

      screenshots:
        form.screenshots,
    };

    const validation =
      validateProject(projectData);

    if (!validation.isValid) {
      setFieldErrors(
        validation.errors,
      );

      setError(
        "Please correct the highlighted fields before saving.",
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    setFieldErrors({});
    setError("");

    await onSubmit(projectData);
  };

  const isEditing = Boolean(
    project?.id,
  );

  const formDisabled =
    saving || mediaUploading;

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-7">
      <div className="mb-7 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
            {isEditing
              ? "Edit Project"
              : "New Project"}
          </p>

          <h2 className="mt-2 font-display text-2xl font-semibold text-white">
            {isEditing
              ? project.title
              : "Add portfolio project"}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={formDisabled}
          aria-label="Close project form"
          className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-red-400/30 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiX />
        </button>
      </div>

      {error && (
        <div className="mb-6 flex gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-200">
          <FiAlertCircle className="mt-0.5 shrink-0" />

          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-8"
        noValidate
      >
        <section>
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Basic Information
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Project title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Pizza Ready"
              required
              error={
                fieldErrors.title
              }
            />

            <Field
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Mobile Game"
              required
              error={
                fieldErrors.category
              }
            />

            <div className="md:col-span-2">
              <TextAreaField
                label="Short summary"
                name="summary"
                value={form.summary}
                onChange={handleChange}
                placeholder="Short description displayed on the project card."
                rows={3}
                required
                error={
                  fieldErrors.summary
                }
                helperText={`${form.summary.length}/300 characters`}
              />
            </div>

            <div className="md:col-span-2">
              <TextAreaField
                label="Full description"
                name="description"
                value={
                  form.description
                }
                onChange={handleChange}
                placeholder="Explain the game, your role, implemented systems and project outcome."
                rows={7}
                required
                error={
                  fieldErrors.description
                }
              />
            </div>

            <Field
              label="Your role"
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Unity Game Developer"
            />

            <Field
              label="Display order"
              name="order"
              value={form.order}
              onChange={handleChange}
              type="number"
              placeholder="0"
              min="0"
              error={
                fieldErrors.order
              }
            />
          </div>
        </section>

        <section className="border-t border-white/10 pt-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Project Details
          </h3>

          <div className="grid gap-5 lg:grid-cols-3">
            <TextAreaField
              label="Responsibilities"
              name="responsibilitiesText"
              value={
                form.responsibilitiesText
              }
              onChange={handleChange}
              placeholder={`Gameplay programming\nAI systems\nFirebase integration`}
              rows={8}
              helperText="Write one responsibility per line."
            />

            <TextAreaField
              label="Key features"
              name="featuresText"
              value={
                form.featuresText
              }
              onChange={handleChange}
              placeholder={`Automatic workers\nUpgrade system\nCustomer queue`}
              rows={8}
              helperText="Write one feature per line."
            />

            <TextAreaField
              label="Technologies"
              name="technologiesText"
              value={
                form.technologiesText
              }
              onChange={handleChange}
              placeholder={`Unity\nC#\nFirebase\nDOTween`}
              rows={8}
              helperText="Write one technology per line."
              error={
                fieldErrors.technologies
              }
            />
          </div>
        </section>

        <section className="border-t border-white/10 pt-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Project Links
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="GitHub URL"
              name="github"
              value={form.github}
              onChange={handleChange}
              type="url"
              placeholder="https://github.com/..."
              error={
                fieldErrors.github
              }
            />

            <Field
              label="YouTube gameplay URL"
              name="video"
              value={form.video}
              onChange={handleChange}
              type="url"
              placeholder="https://youtube.com/..."
              error={
                fieldErrors.video
              }
            />

            <Field
              label="WebGL / live game URL"
              name="live"
              value={form.live}
              onChange={handleChange}
              type="url"
              placeholder="https://..."
              error={
                fieldErrors.live
              }
            />

            <Field
              label="Play Store URL"
              name="playStore"
              value={
                form.playStore
              }
              onChange={handleChange}
              type="url"
              placeholder="https://play.google.com/..."
              error={
                fieldErrors.playStore
              }
            />
          </div>
        </section>

        <section className="border-t border-white/10 pt-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Display Settings
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Fallback icon key"
              name="icon"
              value={form.icon}
              onChange={handleChange}
              placeholder="package"
            />

            <Field
              label="Fallback gradient classes"
              name="visualStyle"
              value={
                form.visualStyle
              }
              onChange={handleChange}
              placeholder="from-cyan-500/20 to-violet-500/20"
            />
          </div>

          <p className="mt-3 text-xs leading-6 text-slate-500">
            These values are used when a
            project does not have a cover
            image.
          </p>
        </section>

        <section className="border-t border-white/10 pt-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Project Media
          </h3>

          <MediaUploader
            coverImage={
              form.coverImage
            }
            screenshots={
              form.screenshots
            }
            disabled={saving}
            onUploadingChange={
              setMediaUploading
            }
            onCoverImageChange={
              handleCoverImageChange
            }
            onScreenshotsChange={
              handleScreenshotsChange
            }
          />

          {fieldErrors.coverImage && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-200">
              <FiAlertCircle className="mt-0.5 shrink-0" />

              <span>
                {
                  fieldErrors.coverImage
                }
              </span>
            </div>
          )}
        </section>

        <section className="border-t border-white/10 pt-8">
          <h3 className="mb-5 font-display text-lg font-semibold text-white">
            Publishing
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <input
                type="checkbox"
                name="published"
                checked={
                  form.published
                }
                onChange={
                  handleChange
                }
                disabled={
                  formDisabled
                }
                className="mt-1 h-4 w-4 accent-cyan-400 disabled:cursor-not-allowed"
              />

              <span>
                <span className="block font-medium text-white">
                  Published
                </span>

                <span className="mt-1 block text-sm leading-6 text-slate-500">
                  Display this project on
                  the public portfolio. A
                  published project must
                  have a cover image.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <input
                type="checkbox"
                name="featured"
                checked={
                  form.featured
                }
                onChange={
                  handleChange
                }
                disabled={
                  formDisabled
                }
                className="mt-1 h-4 w-4 accent-violet-400 disabled:cursor-not-allowed"
              />

              <span>
                <span className="block font-medium text-white">
                  Featured
                </span>

                <span className="mt-1 block text-sm leading-6 text-slate-500">
                  Mark this as an
                  important portfolio
                  project.
                </span>
              </span>
            </label>
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={formDisabled}
            className="focus-ring rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-slate-300 transition hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={formDisabled}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-6 py-3 font-semibold text-ink-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {formDisabled ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950" />

                {mediaUploading
                  ? "Uploading Media..."
                  : "Saving..."}
              </>
            ) : (
              <>
                <FiSave />

                {isEditing
                  ? "Save Changes"
                  : "Create Project"}
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProjectForm;