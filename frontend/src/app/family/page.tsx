'use client';

import { useState } from 'react';
import { ArrowRight, Plus, Trash2, User, Heart, Dog } from 'lucide-react';
import Link from 'next/link';

interface FamilyMember {
  id: string;
  type: 'pai' | 'mae' | 'avo' | 'pet' | 'outro';
  name: string;
}

export default function FamilyPage() {
  const [members, setMembers] = useState<FamilyMember[]>([
    { id: '1', type: 'mae', name: '' },
  ]);

  const addMember = () => {
    setMembers([...members, { id: Date.now().toString(), type: 'outro', name: '' }]);
  };

  const removeMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const updateMember = (id: string, field: keyof FamilyMember, value: string) => {
    setMembers(members.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'pai': return <User className="w-6 h-6 text-blue-500" />;
      case 'mae': return <Heart className="w-6 h-6 text-pink-500" />;
      case 'pet': return <Dog className="w-6 h-6 text-orange-500" />;
      default: return <User className="w-6 h-6 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl mt-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-purple-900 mb-2">Quem faz parte da história? 👨‍👩‍👧‍👦</h1>
          <p className="text-gray-600">
            Vamos usar esses nomes para personalizar as atividades de alfabetização.
          </p>
        </div>

        <div className="space-y-4">
          {members.map((member, index) => (
            <div key={member.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-gray-50 p-3 rounded-full">
                {getIcon(member.type)}
              </div>
              
              <div className="flex-1 grid grid-cols-2 gap-4">
                <select 
                  value={member.type}
                  onChange={(e) => updateMember(member.id, 'type', e.target.value as any)}
                  className="p-3 bg-gray-50 rounded-xl border-none text-gray-700 font-medium focus:ring-2 focus:ring-purple-200"
                >
                  <option value="mae">Mãe</option>
                  <option value="pai">Pai</option>
                  <option value="avo">Avó/Avô</option>
                  <option value="pet">Pet (Cachorro/Gato)</option>
                  <option value="outro">Outro (Tio/Tia)</option>
                </select>

                <input 
                  type="text" 
                  placeholder="Nome (ex: Ana)"
                  value={member.name}
                  onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                  className="p-3 bg-gray-50 rounded-xl border-none text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-purple-200"
                />
              </div>

              {members.length > 1 && (
                <button 
                  onClick={() => removeMember(member.id)}
                  className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          ))}

          <button 
            onClick={addMember}
            className="w-full py-4 border-2 border-dashed border-purple-200 rounded-2xl text-purple-600 font-semibold flex items-center justify-center gap-2 hover:bg-purple-50 hover:border-purple-300 transition-all"
          >
            <Plus className="w-5 h-5" />
            Adicionar Membro
          </button>
        </div>

        <div className="mt-10 flex justify-end">
          <Link href="/modules">
            <button className="bg-purple-600 hover:bg-purple-700 text-white text-lg font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
              Próximo: Escolher Atividades
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
