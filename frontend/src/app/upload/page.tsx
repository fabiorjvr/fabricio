'use client';

import { useState } from 'react';
import { Upload, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

export default function UploadPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create local preview URL
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      
      // Simulate upload process
      setIsUploading(true);
      setTimeout(() => setIsUploading(false), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl mt-10 text-center">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">Vamos transformar seu filho em herói! 🦸‍♂️</h1>
        <p className="text-gray-600 text-lg mb-10">
          O primeiro passo é enviar uma foto bem bonita e nítida do rosto.
        </p>

        <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-dashed border-blue-200 hover:border-blue-400 transition-colors cursor-pointer relative group">
          <input 
            type="file" 
            accept="image/*"
            onChange={handleImageUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          
          {!selectedImage ? (
            <div className="flex flex-col items-center py-10">
              <div className="bg-blue-100 p-6 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-12 h-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Toque para enviar a foto</h3>
              <p className="text-gray-400 mt-2 text-sm">Formatos: JPG ou PNG (Máx 10MB)</p>
            </div>
          ) : (
            <div className="relative w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden shadow-lg">
              <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
              {isUploading ? (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
                </div>
              ) : (
                <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full shadow-lg">
                  <Check className="w-6 h-6" />
                </div>
              )}
            </div>
          )}
        </div>

        {selectedImage && !isUploading && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-4">
            <Link href="/family">
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-3 mx-auto">
                Continuar
                <ArrowRight className="w-6 h-6" />
              </button>
            </Link>
            <p className="text-sm text-gray-400 mt-4">
              Ao continuar, você concorda com nossos termos de uso e privacidade.
            </p>
          </div>
        )}

        <div className="mt-12 grid grid-cols-2 gap-4 text-left">
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <span className="text-2xl mr-2">✅</span>
            <span className="font-medium text-green-800">Boa iluminação</span>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <span className="text-2xl mr-2">✅</span>
            <span className="font-medium text-green-800">Rosto de frente</span>
          </div>
        </div>
      </div>
    </div>
  );
}
