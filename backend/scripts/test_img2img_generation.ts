import { PromptService } from '../src/services/prompt.service';
import { HuggingFaceService } from '../src/services/huggingFace.service';
import { CloudinaryService } from '../src/services/cloudinary.service';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';

async function runImg2ImgTest() {
  console.log('🚀 INICIANDO TESTE ULTRA-REALISTA (IMG2IMG)...');
  console.log('-------------------------------------------');

  const reportPath = path.join(__dirname, '../reports/real_generation_img2img_result.md');
  const sampleImagePath = path.join(__dirname, '../tests/fixtures/sample_child.jpg');
  const tempImagePath = path.join(__dirname, `../reports/temp_${uuidv4()}.png`);

  try {
    // 1. Baixar imagem de exemplo (já que não temos acesso direto ao upload do chat no sistema de arquivos)
    // Usando uma imagem de banco de imagem gratuito (Pexels/Unsplash) de um menino
    if (!fs.existsSync(sampleImagePath)) {
      console.log('⬇️  Baixando imagem de exemplo para teste...');
      const imageUrl = 'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=600'; // Exemplo genérico
      const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
      fs.writeFileSync(sampleImagePath, Buffer.from(response.data as ArrayBuffer));
      console.log('✅ Imagem de exemplo salva.');
    }

    const imageBuffer = fs.readFileSync(sampleImagePath);

    // 2. Gerar Prompt Otimizado para "Personagem Pixar"
    // Nota: Para manter a identidade, o prompt deve descrever a imagem original, mas pedir o estilo.
    const mockDetectedFace = {
      age: 5,
      gender: 'female' as const, // A foto do pexels é menina, ajustando para o teste fazer sentido
      genderProbability: 0.99,
      expression: 'smiling',
      hairColor: 'brown',
      box: { x: 0, y: 0, width: 100, height: 100 }
    };

    const promptService = new PromptService();
    // Forçando estilo Pixar muito forte
    const basePrompt = promptService.generateCartoonPrompt(mockDetectedFace); 
    const prompt = `${basePrompt}, masterpiece, best quality, highly detailed, 3d render, pixar style, disney style`;
    
    console.log('📝 Prompt:', prompt);

    // 3. Chamar Hugging Face (Img2Img)
    console.log('🎨 Chamando Hugging Face (Img2Img - Mantendo traços)...');
    const hfService = new HuggingFaceService();
    const imageBlob = await hfService.generateImageFromImage(prompt, imageBuffer);
    
    const arrayBuffer = await imageBlob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(tempImagePath, buffer);
    console.log('✨ Imagem Gerada salva localmente:', tempImagePath);

    // 4. Salvar no Cloudinary
    console.log('☁️  Salvando no Cloudinary...');
    const cloudinaryService = new CloudinaryService();
    const permanentUrl = await cloudinaryService.uploadImage(tempImagePath);
    console.log('✅ URL Permanente:', permanentUrl);

    // Limpar temp
    fs.unlinkSync(tempImagePath);

    // 5. Relatório
    const reportContent = `
# Relatório de Teste IMG2IMG - Preservação de Identidade
**Data:** ${new Date().toLocaleString()}
**Status:** ✅ SUCESSO

## 1. Conceito
Utilizamos **Image-to-Image** em vez de apenas texto. Isso pega a foto original e a "repinta" com o estilo Pixar, mantendo a estrutura do rosto, olhos e boca muito mais parecidos com a criança real.

## 2. Configuração
- **Prompt:** "${prompt}"
- **Modelo:** SDXL Base 1.0 (Img2Img Mode)
- **Strength (Criatividade):** 0.7 (70% estilo novo, 30% traços originais)

## 3. Resultados
- **Imagem Original (Referência):** (Salva em fixtures)
- **Imagem Gerada (Cloudinary):** ![Final](${permanentUrl})
- **Link:** [Abrir Resultado](${permanentUrl})
`;

    fs.writeFileSync(reportPath, reportContent);
    console.log(`📄 Relatório salvo em: ${reportPath}`);

  } catch (error) {
    console.error('❌ Falha no teste:', error);
  }
}

runImg2ImgTest();
