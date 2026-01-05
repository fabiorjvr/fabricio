import { config } from '../config/env';
import { HfInference } from '@huggingface/inference';

export class HuggingFaceService {
  private hf: HfInference;

  constructor() {
    if (!config.huggingFace.apiToken) {
      console.warn('⚠️ Hugging Face API Token missing in .env');
    }
    this.hf = new HfInference(config.huggingFace.apiToken);
  }

  /**
   * Generates an image using Image-to-Image (img2img) for better likeness preservation
   */
  async generateImageFromImage(prompt: string, imageBuffer: Buffer): Promise<Blob> {
    try {
      console.log('🎨 Starting Img2Img generation (Hugging Face)...');
      
      const response = await this.hf.imageToImage({
        model: 'runwayml/stable-diffusion-v1-5',
        inputs: new Blob([new Uint8Array(imageBuffer)]),
        parameters: {
          prompt: prompt,
          negative_prompt: "photorealistic, photograph, deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, extra limb, missing limb, floating limbs, mutated hands and fingers, disconnected limbs, mutation, mutated, ugly, disgusting, blurry, amputation",
          strength: 0.7, // 0.7 means 70% new generation, 30% original structure. Adjust for likeness.
          guidance_scale: 7.5,
        },
        provider: "hf-inference",
      });

      console.log('✅ Hugging Face Img2Img Output received (Blob)');
      return response as unknown as Blob;

    } catch (error) {
      console.error('❌ Error generating img2img with Hugging Face:', error);
      throw error;
    }
  }

  /**
   * Generates an image using Text-to-Image (Legacy)
   */
  async generateImage(prompt: string): Promise<Blob> {
    try {
      console.log('🎨 Starting generation with prompt (Hugging Face):', prompt);
      
      const response = await this.hf.textToImage({
        model: 'stabilityai/stable-diffusion-xl-base-1.0',
        inputs: prompt,
        parameters: {
          negative_prompt: "photorealistic, photograph, deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, extra limb, missing limb, floating limbs, mutated hands and fingers, disconnected limbs, mutation, mutated, ugly, disgusting, blurry, amputation",
        },
        provider: "hf-inference",
      });

      console.log('✅ Hugging Face Output received (Blob)');
      return response as unknown as Blob;

    } catch (error) {
      console.error('❌ Error generating image with Hugging Face:', error);
      throw error;
    }
  }
}
