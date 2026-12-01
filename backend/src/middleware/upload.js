import multer from 'multer';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/gif',
];

export const MAX_IMAGE_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

// Memory storage avoids relying on ephemeral local server filesystems in production
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (ALLOWED_IMAGE_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const err = new Error('Invalid file type. Only JPEG, PNG, WEBP, SVG, and GIF images are allowed.');
    err.statusCode = 400;
    cb(err, false);
  }
};

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: MAX_IMAGE_FILE_SIZE_BYTES,
  },
  fileFilter,
});

// Middleware supporting both "image" and "file" multipart field names cleanly with 400 error handling
export const handleImageUploadFields = (req, res, next) => {
  const handler = uploadMiddleware.fields([
    { name: 'image', maxCount: 1 },
    { name: 'file', maxCount: 1 },
  ]);

  handler(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File size exceeds the maximum 5MB limit.',
        });
      }
      return res.status(400).json({
        success: false,
        message: `Upload error: ${err.message}`,
      });
    }

    return res.status(err.statusCode || 400).json({
      success: false,
      message: err.message || 'Invalid image upload.',
    });
  });
};
