import multer from "multer";

/**
 * Multer configuration for handling file uploads.
 * This configuration uses memory storage and sets a file size limit of 5MB.
 * It also filters the uploaded files to accept only JPEG, PNG, PDF, and WebP formats.
 */
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (_, file, cb) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];
    allowed.includes(file.mimetype)
      ? cb(null, true)
      : cb(
          new Error(
            "Invalid file type. Only JPEG, PNG, PDF, and WebP images are accepted.",
          ),
        );
  },
});

export default upload;
