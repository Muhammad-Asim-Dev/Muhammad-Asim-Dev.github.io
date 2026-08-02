const cloudName =
  import.meta.env
    .VITE_CLOUDINARY_CLOUD_NAME;

const imageUploadPreset =
  import.meta.env
    .VITE_CLOUDINARY_UPLOAD_PRESET;

const documentUploadPreset =
  import.meta.env
    .VITE_CLOUDINARY_DOCUMENT_PRESET;

const MAX_IMAGE_SIZE =
  10 * 1024 * 1024;

const MAX_RESUME_SIZE =
  5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

function validateCommonConfiguration(
  uploadPreset,
) {
  if (!cloudName) {
    throw new Error(
      "VITE_CLOUDINARY_CLOUD_NAME is missing.",
    );
  }

  if (!uploadPreset) {
    throw new Error(
      "Cloudinary upload preset is missing.",
    );
  }
}

function validateImage(file) {
  if (!(file instanceof File)) {
    throw new Error(
      "Please select a valid image.",
    );
  }

  if (
    !ALLOWED_IMAGE_TYPES.includes(
      file.type,
    )
  ) {
    throw new Error(
      "Only JPG, PNG, WebP and GIF images are allowed.",
    );
  }

  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error(
      "Image size must be less than 10 MB.",
    );
  }
}

function validateResume(file) {
  if (!(file instanceof File)) {
    throw new Error(
      "Please select a valid resume.",
    );
  }

  const isPdf =
    file.type === "application/pdf" ||
    file.name
      .toLowerCase()
      .endsWith(".pdf");

  if (!isPdf) {
    throw new Error(
      "Resume must be a PDF file.",
    );
  }

  if (file.size > MAX_RESUME_SIZE) {
    throw new Error(
      "Resume size must be less than 5 MB.",
    );
  }
}

function createUploadResult(response) {
  return {
    url: response.secure_url,
    publicId: response.public_id,

    width: response.width || null,
    height: response.height || null,

    format: response.format || "",
    bytes: response.bytes || 0,

    originalName:
      response.original_filename || "",

    resourceType:
      response.resource_type || "",
  };
}

function uploadAsset(
  file,
  {
    resourceType,
    uploadPreset,
    folder,
    onProgress,
  },
) {
  validateCommonConfiguration(
    uploadPreset,
  );

  return new Promise(
    (resolve, reject) => {
      const uploadUrl =
        `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

      const formData =
        new FormData();

      formData.append("file", file);

      formData.append(
        "upload_preset",
        uploadPreset,
      );

      if (folder) {
        formData.append(
          "asset_folder",
          folder,
        );
      }

      const request =
        new XMLHttpRequest();

      request.open(
        "POST",
        uploadUrl,
      );

      request.upload.addEventListener(
        "progress",
        (event) => {
          if (
            !event.lengthComputable ||
            typeof onProgress !==
              "function"
          ) {
            return;
          }

          const progress = Math.round(
            (event.loaded / event.total) *
              100,
          );

          onProgress(progress);
        },
      );

      request.addEventListener(
        "load",
        () => {
          let response;

          try {
            response = JSON.parse(
              request.responseText,
            );
          } catch {
            reject(
              new Error(
                "Cloudinary returned an invalid response.",
              ),
            );

            return;
          }

          if (
            request.status >= 200 &&
            request.status < 300
          ) {
            resolve(
              createUploadResult(
                response,
              ),
            );

            return;
          }

          reject(
            new Error(
              response?.error?.message ||
                "Unable to upload file.",
            ),
          );
        },
      );

      request.addEventListener(
        "error",
        () => {
          reject(
            new Error(
              "Network error while uploading file.",
            ),
          );
        },
      );

      request.addEventListener(
        "abort",
        () => {
          reject(
            new Error(
              "File upload was cancelled.",
            ),
          );
        },
      );

      request.send(formData);
    },
  );
}

export function uploadImage(
  file,
  options = {},
) {
  validateImage(file);

  return uploadAsset(file, {
    resourceType: "image",

    uploadPreset:
      imageUploadPreset,

    folder:
      options.folder ||
      "portfolio/projects",

    onProgress:
      options.onProgress,
  });
}

export function uploadResume(
  file,
  options = {},
) {
  validateResume(file);

  return uploadAsset(file, {
    resourceType: "raw",

    uploadPreset:
      documentUploadPreset,

    folder:
      options.folder ||
      "portfolio/resumes",

    onProgress:
      options.onProgress,
  });
}