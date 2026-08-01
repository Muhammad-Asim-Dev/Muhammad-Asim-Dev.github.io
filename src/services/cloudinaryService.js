const cloudName =
  import.meta.env
    .VITE_CLOUDINARY_CLOUD_NAME;

const uploadPreset =
  import.meta.env
    .VITE_CLOUDINARY_UPLOAD_PRESET;

const MAX_IMAGE_SIZE =
  10 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

function validateConfiguration() {
  if (!cloudName) {
    throw new Error(
      "VITE_CLOUDINARY_CLOUD_NAME is missing.",
    );
  }

  if (!uploadPreset) {
    throw new Error(
      "VITE_CLOUDINARY_UPLOAD_PRESET is missing.",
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
      response.resource_type || "image",
  };
}

export function uploadImage(
  file,
  options = {},
) {
  validateConfiguration();
  validateImage(file);

  const {
    folder = "portfolio/projects",
    onProgress,
  } = options;

  return new Promise(
    (resolve, reject) => {
      const uploadUrl =
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

      const formData =
        new FormData();

      formData.append("file", file);

      formData.append(
        "upload_preset",
        uploadPreset,
      );

      /*
       * Some unsigned presets may control
       * the asset folder from Cloudinary.
       *
       * If your preset rejects this field,
       * remove the folder append below and
       * configure the folder inside the
       * Cloudinary upload preset instead.
       */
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

          const message =
            response?.error?.message ||
            "Unable to upload image.";

          reject(new Error(message));
        },
      );

      request.addEventListener(
        "error",
        () => {
          reject(
            new Error(
              "Network error while uploading image.",
            ),
          );
        },
      );

      request.addEventListener(
        "abort",
        () => {
          reject(
            new Error(
              "Image upload was cancelled.",
            ),
          );
        },
      );

      request.send(formData);
    },
  );
}