import { config } from '../config/env';
import Replicate from 'replicate';

export class ReplicateService {
  private replicate: Replicate;

  constructor() {
    if (!config.replicate.apiToken) {
      console.warn('⚠️ Replicate API Token missing in .env');
    }
    this.replicate = new Replicate({
      auth: config.replicate.apiToken,
    });
  }

  /**
   * Generates an image using Stable Diffusion XL via Replicate
   */
  async generateImage(prompt: string): Promise<string> {
    try {
      console.log('🎨 Starting generation with prompt:', prompt);
      
      const output = await this.replicate.run(
        "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        {
          input: {
            prompt: prompt,
            width: 768,
            height: 1024,
            refine: "expert_ensemble_refiner",
            scheduler: "K_EULER",
            lora_scale: 0.6,
            num_outputs: 1,
            guidance_scale: 7.5,
            apply_watermark: false,
            high_noise_frac: 0.8,
            negative_prompt: "photorealistic, photograph, deformed, distorted, disfigured, poorly drawn, bad anatomy, wrong anatomy, extra limb, missing limb, floating limbs, mutated hands and fingers, disconnected limbs, mutation, mutated, ugly, disgusting, blurry, amputation"
          }
        }
      );

      console.log('✅ Replicate Output:', output);

      // Replicate usually returns an array of URLs
      if (Array.isArray(output) && output.length > 0) {
        return output[0] as string;
      }
      return String(output);

    } catch (error) {
      console.error('❌ Error generating image:', error);
      throw error;
    }
  }
}
