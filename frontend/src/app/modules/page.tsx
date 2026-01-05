'use client';

import { useState } from 'react';
import { BookOpen, Palette, Calculator, Puzzle, ArrowRight, CheckCircle2 } from 'lucide-react';

const MODULES = [
  {
    id: 'pintura',
    title: 'Livro de Colorir',
    description: 'Seu filho e a família transformados em desenhos para colorir.',
    icon: <Palette className="w-8 h-8 text-pink-500" />,
    color: 'bg-pink-50 border-pink-100',
    price: 'Grátis'
  },
  {
    id: 'alfabetizacao',
    title: 'Alfabetização',
    description: 'Aprenda a escrever o nome do papai, da mamãe e do pet.',
    icon: <BookOpen className="w-8 h-8 text-blue-500" />,
    color: 'bg-blue-50 border-blue-100',
    price: 'Premium'
  },
  {
    id: 'matematica',
    title: 'Matemática Básica',
    description: 'Somas e subtrações usando os brinquedos favoritos.',
    icon: <Calculator className="w-8 h-8 text-green-500" />,
    color: 'bg-green-50 border-green-100',
    price: 'Premium'
  },
  {
    id: 'logica',
    title: 'Lógica e Jogos',
    description: 'Encontre as diferenças e jogos de memória personalizados.',
    icon: <Puzzle className="w-8 h-8 text-orange-500" />,
    color: 'bg-orange-50 border-orange-100',
    price: 'Premium'
  }
];

export default function ModulesPage() {
  const [selected, setSelected] = useState<string[]>(['pintura']);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleModule = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(m => m !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // Mock data for MVP flow
      const requestData = {
        childName: "João", // Should come from previous step context
        childPhotoUrl: "https://images.pexels.com/photos/35537/child-children-girl-happy.jpg", // Mock
        familyMembers: [],
        moduleType: selected[0] || 'pintura'
      };

      const response = await fetch('http://localhost:3001/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      });

      const data = await response.json();
      console.log('Generation Result:', data);
      
      if (data.characterUrl) {
        // Redirect to result page (TODO)
        alert(`Sucesso! Imagem gerada: ${data.characterUrl}`);
      }

    } catch (error) {
      console.error('Error generating:', error);
      alert('Erro ao gerar conteúdo. Tente novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl mt-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-indigo-900 mb-4">O que vamos aprender hoje? 🎓</h1>
          <p className="text-xl text-gray-600">
            Selecione os módulos para gerar seu caderno de atividades personalizado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {MODULES.map((module) => (
            <div 
              key={module.id}
              onClick={() => toggleModule(module.id)}
              className={`
                relative p-8 rounded-3xl border-2 transition-all cursor-pointer group
                ${selected.includes(module.id) 
                  ? 'border-indigo-600 shadow-xl scale-[1.02] bg-white' 
                  : `${module.color} border-transparent hover:border-indigo-200 hover:shadow-md`
                }
              `}
            >
              {selected.includes(module.id) && (
                <div className="absolute top-4 right-4 text-indigo-600">
                  <CheckCircle2 className="w-8 h-8 fill-indigo-100" />
                </div>
              )}

              <div className="flex items-start gap-6">
                <div className={`p-4 rounded-2xl bg-white shadow-sm ${selected.includes(module.id) ? 'bg-indigo-50' : ''}`}>
                  {module.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{module.description}</p>
                  <span className={`
                    inline-block mt-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                    ${module.price === 'Grátis' ? 'bg-green-100 text-green-700' : 'bg-indigo-100 text-indigo-700'}
                  `}>
                    {module.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`
              bg-indigo-600 hover:bg-indigo-700 text-white text-2xl font-bold py-5 px-16 rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center gap-3
              ${isGenerating ? 'opacity-70 cursor-wait' : 'animate-pulse'}
            `}
          >
            {isGenerating ? 'CRIANDO MÁGICA... ✨' : 'GERAR MEU LIVRO MÁGICO ✨'}
          </button>
          <p className="text-gray-400 text-sm">Tempo estimado: 30 segundos</p>
        </div>
      </div>
    </div>
  );
}
