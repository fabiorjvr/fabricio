# Fabricio - Educação Personalizada com IA 🚀

Fabricio é um SaaS inovador focado em alfabetização e educação infantil personalizada. O sistema utiliza Inteligência Artificial Generativa para transformar fotos de crianças em personagens de histórias e livros de atividades, tornando o aprendizado uma jornada mágica e protagonista.

## 🌟 Funcionalidades Principais

- **Transformação de Avatar:** Converte fotos reais em personagens estilizados (Disney/Pixar style) mantendo a semelhança da criança.
- **Conteúdo Contextual:** Atividades baseadas nos nomes dos familiares (Pai, Mãe, Pets) e preferências pessoais.
- **Módulos Educativos:**
  - 🎨 Livro de Colorir Personalizado.
  - 📚 Alfabetização com nomes da família.
  - 🔢 Matemática básica com objetos favoritos.
- **Geração de PDF:** Criação automática de cadernos de atividades prontos para impressão.

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS + Shadcn/UI
- **Ícones:** Lucide React

### Backend
- **Runtime:** Node.js + Express
- **Linguagem:** TypeScript
- **Banco de Dados:** SQLite (Desenvolvimento) / PostgreSQL (Produção)
- **ORM:** Prisma
- **Processamento de Imagem:** Hugging Face Inference API (Stable Diffusion XL)

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 18+
- NPM ou Yarn

### Configuração do Backend
1. Entre na pasta `backend`:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure o arquivo `.env` (use o `.env.example` como base).
4. Execute as migrações do banco de dados:
   ```bash
   npx prisma migrate dev
   ```
5. Inicie o servidor:
   ```bash
   npm run dev
   ```

### Configuração do Frontend
1. Entre na pasta `frontend`:
   ```bash
   cd frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o ambiente de desenvolvimento:
   ```bash
   npm run dev
   ```

## 🔒 Segurança e Privacidade

O projeto foi construído seguindo boas práticas de segurança:
- **Exclusão de Segredos:** Arquivos `.env`, bancos de dados locais e pastas `node_modules` estão devidamente ignorados no `.gitignore`.
- **Processamento Efêmero:** As imagens originais são processadas e podem ser descartadas após a geração para garantir a privacidade.

## 📄 Licença

Este projeto é de uso privado e educacional.

---
Desenvolvido por **Fábio Rosestolato**
