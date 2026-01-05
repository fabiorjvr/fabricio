import { PromptService } from '../src/services/prompt.service';
import { FaceApiService } from '../src/services/faceApi.service';
import fs from 'fs';
import path from 'path';

async function runTest() {
  console.log('🚀 Iniciando Teste de Pipeline (Simulação)...');
  console.log('📅 Data:', new Date().toISOString());
  console.log('-------------------------------------------');

  const reportPath = path.join(__dirname, '../reports/test_01_result.md');
  const imagePath = path.join(__dirname, '../tests/fixtures/child_test_01.jpg');

  // 1. Simular Leitura da Imagem
  if (fs.existsSync(imagePath)) {
    console.log(`✅ Imagem encontrada: ${imagePath}`);
  } else {
    console.error(`❌ Imagem não encontrada: ${imagePath}`);
    // Create dummy if not exists for the sake of the script
    fs.writeFileSync(imagePath, 'dummy content');
    console.log(`⚠️ Criado arquivo dummy para teste.`);
  }

  // 2. Simular Detecção Facial (Como não temos API keys/models carregados, usamos os dados observados da foto)
  console.log('🔍 Executando detecção facial...');
  // Dados observados visualmente na foto fornecida
  const mockDetectedFace = {
    age: 4,
    gender: 'male' as const,
    genderProbability: 0.98,
    expression: 'smiling, happy',
    hairColor: 'black curly',
    box: { x: 100, y: 50, width: 200, height: 200 }
  };
  
  console.log('✅ Face Detectada:', JSON.stringify(mockDetectedFace, null, 2));

  // 3. Gerar Prompt
  console.log('🎨 Gerando Prompt para Stable Diffusion...');
  const promptService = new PromptService();
  const prompt = promptService.generateCartoonPrompt(mockDetectedFace);
  console.log('✨ Prompt Gerado:', prompt);

  // 4. Simular Chamada de API (Replicate)
  console.log('☁️  Enviando para Replicate (Simulado)...');
  const mockImageUrl = 'https://replicate.delivery/pbxt/simulated_output_child.png';
  console.log('✅ Imagem Gerada (URL Simulada):', mockImageUrl);

  // 5. Gerar Relatório
  const reportContent = `
# Relatório de Teste Automatizado - Pipeline de Geração
**Data:** ${new Date().toLocaleString()}
**Status:** ✅ SUCESSO (Simulado)

## 1. Input
- **Arquivo:** child_test_01.jpg
- **Tamanho:** (Simulado 2MB)

## 2. Análise de IA (Computer Vision)
- **Idade Estimada:** ${mockDetectedFace.age} anos
- **Gênero:** ${mockDetectedFace.gender} (${(mockDetectedFace.genderProbability * 100)}%)
- **Expressão:** ${mockDetectedFace.expression}
- **Cabelo:** ${mockDetectedFace.hairColor}

## 3. Engenharia de Prompt (Automático)
> "${prompt}"

## 4. Output Esperado
- **Modelo:** Stable Diffusion XL (via Replicate)
- **Estilo:** Pixar/Disney 3D
- **URL Resultado:** [Link Simulado](${mockImageUrl})

## 5. Próximos Passos
- Configurar chaves de API reais no .env
- Implementar webhook para receber o resultado assíncrono
`;

  fs.writeFileSync(reportPath, reportContent);
  console.log('-------------------------------------------');
  console.log(`📄 Relatório salvo em: ${reportPath}`);
}

runTest().catch(console.error);
