import { PromptService } from '../src/services/prompt.service';
import { ReplicateService } from '../src/services/replicate.service';
import { CloudinaryService } from '../src/services/cloudinary.service';
import fs from 'fs';
import path from 'path';

async function runRealTest() {
  console.log('🚀 INICIANDO TESTE REAL DE GERAÇÃO (CUSTO $$)...');
  console.log('-------------------------------------------');

  const reportPath = path.join(__dirname, '../reports/real_generation_result.md');
  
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

    // 3. Chamar Replicate (REAL)
    console.log('🎨 Chamando Replicate (Aguarde ~10-20s)...');
    const replicateService = new ReplicateService();
    const generatedImageUrl = await replicateService.generateImage(prompt);
    console.log('✨ Imagem Gerada (Temporária):', generatedImageUrl);

    // 4. Salvar no Cloudinary (Persistência)
    console.log('☁️  Salvando no Cloudinary...');
    const cloudinaryService = new CloudinaryService();
    const permanentUrl = await cloudinaryService.uploadFromUrl(generatedImageUrl);
    console.log('✅ URL Permanente:', permanentUrl);

    // 5. Relatório
    const reportContent = `
# Relatório de Teste REAL - Geração de Imagem
**Data:** ${new Date().toLocaleString()}
**Status:** ✅ SUCESSO

## 1. Configuração
- **Prompt:** "${prompt}"
- **Modelo:** SDXL (via Replicate)

## 2. Resultados
- **Imagem Temporária (Replicate):** ![Temp](${generatedImageUrl})
- **Imagem Permanente (Cloudinary):** ![Final](${permanentUrl})
- **Link Cloudinary:** [Abrir Imagem](${permanentUrl})

## 3. Próximos Passos
- Implementar upload da foto do usuário no frontend
- Conectar este fluxo ao botão "Gerar"
`;

    fs.writeFileSync(reportPath, reportContent);
    console.log(`📄 Relatório salvo em: ${reportPath}`);

  } catch (error) {
    console.error('❌ Falha no teste:', error);
  }
}

runRealTest();
