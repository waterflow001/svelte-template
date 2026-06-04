import * as crypto from 'crypto';

/**
 * Upload a file to Cloudinary using the REST API (Cloudflare Workers compatible)
 * @param fileBuffer - Buffer containing file data
 * @param fileName - Name of the file (without extension)
 * @param folder - Cloudinary folder path (e.g., 'monplaisir/menu')
 * @returns Object with publicId and secure URL
 */
export async function uploadToCloudinary(
  fileBuffer: Buffer,
  fileName: string,
  folder: string = 'monplaisir'
) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Missing Cloudinary environment variables');
  }

  // Convert buffer to base64
  const base64Data = fileBuffer.toString('base64');
  const dataURI = `data:application/octet-stream;base64,${base64Data}`;

  // Generate signature for secure upload
  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&public_id=${fileName}&timestamp=${timestamp}`;
  const signature = crypto
    .createHash('sha256')
    .update(paramsToSign + apiSecret)
    .digest('hex');

  // Create form data
  const formData = new FormData();
  formData.append('file', dataURI);
  formData.append('public_id', fileName);
  formData.append('folder', folder);
  formData.append('resource_type', 'auto');
  formData.append('quality', 'auto');
  formData.append('fetch_format', 'auto');
  formData.append('api_key', apiKey);
  formData.append('timestamp', timestamp.toString());
  formData.append('signature', signature);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Cloudinary upload failed: ${error.error?.message || 'Unknown error'}`);
    }

    const result = await response.json() as {
      public_id: string;
      secure_url: string;
      url: string;
      width: number;
      height: number;
    };

    return {
      publicId: result.public_id,
      url: result.secure_url,
      cloudinaryUrl: result.url,
      width: result.width,
      height: result.height,
    };
  } catch (error) {
    throw new Error(
      `Cloudinary upload error: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Delete an image from Cloudinary using REST API
 * @param publicId - Public ID of the image (e.g., 'monplaisir/menu/burger-mcc')
 */
export async function deleteFromCloudinary(publicId: string): Promise<boolean> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Missing Cloudinary environment variables');
  }

  try {
    // Validate publicId to prevent directory traversal attacks
    if (!publicId || typeof publicId !== 'string') {
      throw new Error('Invalid publicId');
    }

    // Ensure publicId stays within monplaisir folder
    if (!publicId.startsWith('monplaisir/')) {
      throw new Error('Invalid publicId: must be within monplaisir folder');
    }

    // Prevent path traversal attempts
    if (publicId.includes('..') || publicId.includes('//')) {
      throw new Error('Invalid publicId: contains illegal characters');
    }

    // Generate signature for deletion
    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `public_id=${publicId}&timestamp=${timestamp}`;
    const signature = crypto
      .createHash('sha256')
      .update(paramsToSign + apiSecret)
      .digest('hex');

    // Create form data for deletion
    const formData = new FormData();
    formData.append('public_id', publicId);
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp.toString());
    formData.append('signature', signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error('Failed to delete image from Cloudinary');
    }

    const result = await response.json() as { result: string };
    return result.result === 'ok';
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
}

/**
 * Generate a transformed image URL with specific dimensions (URL-only, no API call needed)
 * @param publicId - Public ID of the image
 * @param width - Width in pixels
 * @param height - Height in pixels
 * @param crop - Crop type (fill, fit, scale, etc.)
 */
export function generateCloudinaryUrl(
  publicId: string,
  width?: number,
  height?: number,
  crop: string = 'fill'
): string {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  
  if (!cloudName) {
    throw new Error('Missing CLOUDINARY_CLOUD_NAME environment variable');
  }

  const params = new URLSearchParams();
  params.set('f_auto', 'true');
  params.set('q_auto', 'true');

  if (width) params.set('w', width.toString());
  if (height) params.set('h', height.toString());
  params.set('c', crop);

  const queryString = params.toString();
  return `https://res.cloudinary.com/${cloudName}/image/upload/${queryString}/${publicId}`;
}
