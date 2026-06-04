/**
 * Image Upload API
 * Handles menu item image uploads to Cloudinary
 * Replaces filesystem storage with cloud-based CDN
 */

import { json } from '@sveltejs/kit';
import { uploadToCloudinary, deleteFromCloudinary } from '$lib/server/cloudinary';
import { requireStaffOrAdmin } from '$lib/server/guards';
import type { RequestHandler } from './$types';

// Maximum file size: 5MB
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// Allowed image types
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

interface UploadResponse {
  success: boolean;
  url?: string;
  publicId?: string;
  width?: number;
  height?: number;
  message?: string;
}

export const POST: RequestHandler = async (event) => {
  try {
    // Staff or admin can upload images
    requireStaffOrAdmin(event.locals);

    const formData = await event.request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return json(
        { success: false, message: 'No file provided' } as UploadResponse,
        { status: 400 }
      );
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return json(
        {
          success: false,
          message: 'Invalid file type. Allowed: JPEG, PNG, WebP, GIF',
        } as UploadResponse,
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return json(
        { success: false, message: 'File too large. Maximum size: 5MB' } as UploadResponse,
        { status: 400 }
      );
    }

    // Generate unique filename
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    const fileName = `menu-${timestamp}-${random}`;

    // Upload to Cloudinary
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadToCloudinary(buffer, fileName, 'monplaisir/menu');

    console.log(`✅ Image uploaded to Cloudinary: ${result.url}`);

    return json({
      success: true,
      url: result.url,
      publicId: result.publicId,
      width: result.width,
      height: result.height,
      message: 'Image uploaded to Cloudinary successfully',
    } as UploadResponse);
  } catch (err) {
    console.error('Image upload error:', err);
    return json(
      { success: false, message: err instanceof Error ? err.message : 'Failed to upload image' } as UploadResponse,
      { status: 500 }
    );
  }
};

export const DELETE: RequestHandler = async (event) => {
  try {
    requireStaffOrAdmin(event.locals);

    const publicId = event.url.searchParams.get('publicId');

    if (!publicId) {
      return json({ success: false, message: 'No publicId provided' }, { status: 400 });
    }

    await deleteFromCloudinary(publicId);

    console.log(`✅ Image deleted from Cloudinary: ${publicId}`);

    return json({ success: true, message: 'Image deleted successfully' });
  } catch (err) {
    console.error('Image delete error:', err);
    return json(
      { success: false, message: err instanceof Error ? err.message : 'Failed to delete image' },
      { status: 500 }
    );
  }
};
