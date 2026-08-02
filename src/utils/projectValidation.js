function isValidHttpUrl(value) {
  if (!value) {
    return true;
  }

  try {
    const url = new URL(value);

    return (
      url.protocol === "http:" ||
      url.protocol === "https:"
    );
  } catch {
    return false;
  }
}

export function validateProject(
  project,
) {
  const errors = {};

  if (!project.title?.trim()) {
    errors.title =
      "Project title is required.";
  } else if (
    project.title.trim().length < 3
  ) {
    errors.title =
      "Title must contain at least 3 characters.";
  } else if (
    project.title.trim().length >
    100
  ) {
    errors.title =
      "Title must not exceed 100 characters.";
  }

  if (!project.category?.trim()) {
    errors.category =
      "Category is required.";
  }

  if (!project.summary?.trim()) {
    errors.summary =
      "Short summary is required.";
  } else if (
    project.summary.trim().length <
    20
  ) {
    errors.summary =
      "Summary must contain at least 20 characters.";
  } else if (
    project.summary.trim().length >
    300
  ) {
    errors.summary =
      "Summary must not exceed 300 characters.";
  }

  if (!project.description?.trim()) {
    errors.description =
      "Full description is required.";
  } else if (
    project.description.trim()
      .length < 50
  ) {
    errors.description =
      "Description must contain at least 50 characters.";
  }

  if (
    !Array.isArray(
      project.technologies,
    ) ||
    project.technologies.length === 0
  ) {
    errors.technologies =
      "Add at least one technology.";
  }

  if (
    project.published &&
    !project.coverImage?.url
  ) {
    errors.coverImage =
      "A published project requires a cover image.";
  }

  const links = [
    ["github", project.github],
    ["live", project.live],
    ["video", project.video],
    [
      "playStore",
      project.playStore,
    ],
  ];

  links.forEach(([field, value]) => {
    if (!isValidHttpUrl(value)) {
      errors[field] =
        "Enter a complete URL starting with http:// or https://";
    }
  });

  const order = Number(
    project.order,
  );

  if (
    !Number.isInteger(order) ||
    order < 0
  ) {
    errors.order =
      "Order must be a positive whole number.";
  }

  return {
    isValid:
      Object.keys(errors).length ===
      0,

    errors,
  };
}