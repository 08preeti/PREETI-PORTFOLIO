import { v2 as cloudinary } from 'cloudinary';

const getCloudinaryCredentials = () => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  return { cloudName, apiKey, apiSecret };
};

export const isCloudinaryConfigured = () => {
  const { cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  return Boolean(cloudName && apiKey && apiSecret);
};

const configureCloudinary = () => {
  const { cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
  if (!cloudName || !apiKey || !apiSecret) {
    const err = new Error(
      'Cloudinary cloud storage is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
    );
    err.statusCode = 503;
    throw err;
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
};

export const sanitizeFolderName = (folder = 'general') => {
  const cleaned = String(folder)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, '');
  return cleaned || 'general';
};

const cloudinaryHandlers = {
  /**
   * Upload an in-memory image buffer directly to Cloudinary (zero local disk storage).
   */
  async uploadBufferToCloudinary(buffer, options = {}) {
    if (!buffer || !Buffer.isBuffer(buffer)) {
      const err = new Error('Invalid or empty file buffer provided for upload.');
      err.statusCode = 400;
      throw err;
    }

    const client = configureCloudinary();
    const folder = sanitizeFolderName(options.folder || 'general');
    const isSvg = options.mimetype === 'image/svg+xml';

    const uploadOptions = {
      folder: `panelverse/${folder}`,
      resource_type: 'image',
      ...(isSvg
        ? {}
        : {
            transformation: [
              { width: 2000, height: 2000, crop: 'limit' },
              { quality: 'auto', fetch_format: 'auto' },
            ],
          }),
    };

    return new Promise((resolve, reject) => {
      const stream = client.uploader.upload_stream(uploadOptions, (error, result) => {
        if (error || !result) {
          const httpCode = error?.http_code || 502;
          const baseMessage = error?.message || 'Cloudinary upload failed';
          const detailedMessage =
            httpCode === 403
              ? 'Cloudinary rejected upload (403 Forbidden): API key lacks "create" upload permission.'
              : baseMessage;
          const uploadErr = new Error(detailedMessage);
          uploadErr.statusCode = httpCode === 403 ? 502 : httpCode >= 400 && httpCode < 600 ? httpCode : 502;
          return reject(uploadErr);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format || (isSvg ? 'svg' : 'image'),
          bytes: result.bytes || buffer.length,
          width: result.width || 0,
          height: result.height || 0,
          resourceType: result.resource_type || 'image',
          folder,
        });
      });

      stream.end(buffer);
    });
  },

  /**
   * Delete an image from Cloudinary by publicId.
   */
  async deleteFromCloudinary(publicId) {
    if (!publicId || typeof publicId !== 'string' || publicId.startsWith('local-')) {
      return { skipped: true };
    }

    if (!isCloudinaryConfigured()) {
      return { skipped: true, reason: 'Cloudinary credentials not configured' };
    }

    const client = configureCloudinary();
    const result = await client.uploader.destroy(publicId, { resource_type: 'image' });
    return result;
  },
};

export const cloudinaryService = cloudinaryHandlers;
export const uploadBufferToCloudinary = (...args) => cloudinaryHandlers.uploadBufferToCloudinary(...args);
export const deleteFromCloudinary = (...args) => cloudinaryHandlers.deleteFromCloudinary(...args);
