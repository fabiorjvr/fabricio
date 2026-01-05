export interface DetectedFace {
  age: number;
  gender: 'male' | 'female';
  genderProbability: number;
  expression: string;
  hairColor?: string;
}

export class PromptService {
  /**
   * Generates a Stable Diffusion prompt based on detected face attributes
   */
  generateCartoonPrompt(face: DetectedFace): string {
    const basePrompt = "A whimsical children's book illustration of a cute cartoon character";
    
    // Logic to map age/gender to character description
    const genderTerm = face.gender === 'male' ? 'little boy' : 'little girl';
    const ageTerm = `${Math.round(face.age)} years old`;
    
    const expression = face.expression ? `, ${face.expression} expression` : ', happy expression';
    const hair = face.hairColor ? `, ${face.hairColor} hair` : '';

    const style = "Pixar style, 3d render, 8k, detailed, vibrant colors, soft lighting, white background, masterpiece, best quality, highly detailed, sharp focus, disney animation style";
    
    // Negative prompt is usually handled by the API configuration, but good to have ready
    // const negativePrompt = "distorted face, ugly, extra fingers, text, watermark, blurry";

    return `${basePrompt}, ${genderTerm}, ${ageTerm}${hair}${expression}, ${style}`;
  }

  /**
   * Generates a prompt for specific activity
   */
  generateActivityPrompt(face: DetectedFace, activity: string): string {
    const base = this.generateCartoonPrompt(face);
    return `${base}, doing ${activity}, full body action shot`;
  }
}
