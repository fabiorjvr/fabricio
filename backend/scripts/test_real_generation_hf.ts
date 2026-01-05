import { PromptService } from '../src/services/prompt.service';
import { HuggingFaceService } from '../src/services/huggingFace.service';
import { CloudinaryService } from '../src/services/cloudinary.service';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

async function runRealTest() {
  console.log('🚀 INICIANDO TESTE REAL DE GERAÇÃO (HUGGING FACE - FREE)...');
  console.log('-------------------------------------------');

  const reportPath = path.join(__dirname, '../reports/real_generation_hf_result.md');
  const tempImagePath = path.join(__dirname, `../reports/temp_${uuidv4()}.png`);
  
  // 1. Mock de Dados (Usando os mesmos dados da foto do menino)
  const mockDetectedFace = {
    age: 4,
    gender: 'male' as const,
    genderProbability: 0.98,
    expression: 'smiling, happy',
    hairColor: 'black curly',
    box: { x: 100, y: 50, width: 200, height: 200 }
  };

  try {
    // 2. Gerar Prompt
    const promptService = new PromptService();
    const prompt = promptService.generateCartoonPrompt(mockDetectedFace);
    console.log('📝 Prompt:', prompt);

    // 3. Chamar Hugging Face (REAL)
    console.log('🎨 Chamando Hugging Face (Aguarde ~15-30s)...');
    const hfService = new HuggingFaceService();
    const imageBlob = await hfService.generateImage(prompt);
    
    // Converter Blob para Buffer e salvar localmente temporariamente
    const arrayBuffer = await imageBlob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(tempImagePath, buffer);
    console.log('✨ Imagem Gerada salva localmente:', tempImagePath);

    // 4. Salvar no Cloudinary (Persistência)
    console.log('☁️  Salvando no Cloudinary...');
    const cloudinaryService = new CloudinaryService();
    const permanentUrl = await cloudinaryService.uploadImage(tempImagePath);
    console.log('✅ URL Permanente:', permanentUrl);

    // Limpar arquivo temporário
    fs.unlinkSync(tempImagePath);

    // 5. Relatório
    const reportContent = `
# Relatório de Teste REAL - Geração de Imagem (Hugging Face)
**Data:** ${new Date().toLocaleString()}
**Status:** ✅ SUCESSO

## 1. Configuração
- **Prompt:** "${prompt}"
- **Modelo:** stabilityai/stable-diffusion-xl-base-1.0 (Hugging Face)

## 2. Resultados
- **Imagem Permanente (Cloudinary):** ![Final](${permanentUrl})
- **Link Cloudinary:** [Abrir Imagem](${permanentUrl})

## 3. Próximos Passos
- Integrar fluxo no Frontend
`;

    fs.writeFileSync(reportPath, reportContent);
    console.log(`📄 Relatório salvo em: ${reportPath}`);

  } catch (error) {
    console.error('❌ Falha no teste:', error);
  }
}

runRealTest();
