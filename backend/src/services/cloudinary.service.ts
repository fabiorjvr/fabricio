import { config } from '../config/env';
import { v2 as cloudinary } from 'cloudinary';

export class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: config.cloudinary.cloudName,
      api_key: config.cloudinary.apiKey,
      api_secret: config.cloudinary.apiSecret,
      secure: true,
    });
  }

  async uploadImage(filePath: string): Promise<string> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: 'saas-kids-content',
      });
      return result.secure_url;
    } catch (error) {
      console.error('❌ Cloudinary Upload Error:', error);
      throw error;
    }
  }

  async uploadFromUrl(imageUrl: string): Promise<string> {
    try {
      const result = await cloudinary.uploader.upload(imageUrl, {
        folder: 'saas-kids-content',
      });
      return result.secure_url;
    } catch (error) {
      console.error('❌ Cloudinary Upload (URL) Error:', error);
      throw error;
    }
  }
}
