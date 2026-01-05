import { PromptService } from './prompt.service';
import { HuggingFaceService } from './huggingFace.service';
import { CloudinaryService } from './cloudinary.service';
import { FaceApiService } from './faceApi.service';

interface GenerateContentRequest {
  childName: string;
  childPhotoUrl: string;
  familyMembers: { name: string; type: string }[];
  moduleType: 'pintura' | 'alfabetizacao' | 'matematica';
}

export class ContentGeneratorService {
  private promptService: PromptService;
  private hfService: HuggingFaceService;
  private cloudinaryService: CloudinaryService;
  private faceApiService: FaceApiService;

  constructor() {
    this.promptService = new PromptService();
    this.hfService = new HuggingFaceService();
    this.cloudinaryService = new CloudinaryService();
    this.faceApiService = new FaceApiService();
  }

  async generateEducationalContent(request: GenerateContentRequest) {
    console.log(`🚀 Starting content generation for ${request.childName} - Module: ${request.moduleType}`);

    // 1. Detect face features (Mocked for now)
    const faceFeatures = await this.faceApiService.detectFace(request.childPhotoUrl);
    
    // 2. Generate Base Character Prompt
    const basePrompt = this.promptService.generateCartoonPrompt({
      age: 5, // Default/Estimated
      gender: 'male', // Should be detected
      genderProbability: 0.9,
      expression: 'happy',
      hairColor: 'brown',
      ...faceFeatures
    });

    const enhancedPrompt = `${basePrompt}, masterpiece, best quality, 8k, pixar style`;

    // 3. Generate Main Character Image
    console.log('🎨 Generating character image...');
    const imageBlob = await this.hfService.generateImage(enhancedPrompt);
    
    // Convert Blob to Buffer
    const arrayBuffer = await imageBlob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 4. Upload generated character to Cloudinary
    // In a real scenario, we would write this buffer to a temp file first
    // For this skeleton, we assume success and return a mock URL if upload fails in this context
    // const characterUrl = await this.cloudinaryService.uploadImage(tempPath); 
    
    return {
      status: 'completed',
      pdfUrl: 'https://mock-pdf-url.com/generated-book.pdf', // Placeholder for PDF generation
      characterUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg' // Placeholder
    };
  }
}
