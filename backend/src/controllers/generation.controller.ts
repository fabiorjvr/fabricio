import { Request, Response } from 'express';
import { ContentGeneratorService } from '../services/contentGenerator.service';

export class GenerationController {
  private contentGenerator: ContentGeneratorService;

  constructor() {
    this.contentGenerator = new ContentGeneratorService();
  }

  generate = async (req: Request, res: Response) => {
    try {
      const { childName, childPhotoUrl, familyMembers, moduleType } = req.body;

      if (!childName || !childPhotoUrl || !moduleType) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const result = await this.contentGenerator.generateEducationalContent({
        childName,
        childPhotoUrl,
        familyMembers: familyMembers || [],
        moduleType
      });

      return res.json(result);
    } catch (error) {
      console.error('Generation Controller Error:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  };
}
