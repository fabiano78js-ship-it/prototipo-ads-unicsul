import { useState } from 'react';
import { ArrowRight, ArrowLeft, Eye, Lightbulb } from 'lucide-react';

interface PerspectiveScreenProps {
  onNext: (perspective: string) => void;
  onBack: () => void;
}

export function PerspectiveScreen({ onNext, onBack }: PerspectiveScreenProps) {
  const [perspective, setPerspective] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (perspective.trim()) {
      onNext(perspective);
    }
  };

  const examplePerspectives = [
    { icon: Lightbulb, text: "Quero ser mais estratégico e menos reativo" },
    { icon: Eye, text: "Busco equilíbrio entre crescimento pessoal e profissional" },
    { icon: Lightbulb, text: "Desejo reinventar minha abordagem atual" }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Qual sua perspectiva? 🔭
          </h2>
          <p className="text-lg text-gray-600">
            Como você enxerga seu futuro profissional?
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 backdrop-blur-sm bg-opacity-95">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Sua perspectiva</h3>
            </div>
            <p className="text-gray-600 ml-15">
              Descreva como você vê seu futuro, o que deseja alcançar e qual direção quer tomar na sua carreira.
            </p>
          </div>

          {/* Example Buttons */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-600 mb-3">Exemplos de perspectivas:</p>
            <div className="space-y-3">
              {examplePerspectives.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPerspective(example.text)}
                  className="w-full flex items-start gap-3 px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg text-sm text-left text-gray-700 border border-purple-200 transition-all duration-200 hover:shadow-md hover:scale-102 active:scale-95"
                >
                  <example.icon className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span>{example.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="perspective" className="block font-medium text-gray-800 mb-3">
                Descreva sua perspectiva
              </label>
              <textarea
                id="perspective"
                value={perspective}
                onChange={(e) => setPerspective(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className={`w-full px-6 py-4 text-lg rounded-xl border-2 transition-all duration-300 resize-none ${
                  isFocused 
                    ? 'border-purple-600 shadow-lg shadow-purple-100' 
                    : 'border-gray-200 shadow-sm'
                } focus:outline-none`}
                placeholder="Exemplo: Vejo-me liderando projetos inovadores, desenvolvendo habilidades de gestão e impactando positivamente minha área..."
                rows={6}
                required
              />
              <div className="mt-2 text-right">
                <span className={`text-sm ${perspective.length > 50 ? 'text-purple-600' : 'text-gray-400'}`}>
                  {perspective.length} caracteres
                </span>
              </div>
            </div>

            {/* Info Box */}
            {perspective.length > 100 && (
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-800 text-center">
                  ✓ Ótimo! Sua perspectiva está bem detalhada.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-gray-100 text-gray-700 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:bg-gray-200 hover:shadow-lg active:scale-95"
              >
                <ArrowLeft className="w-5 h-5" />
                Voltar
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-purple-300 hover:scale-105 active:scale-95"
              >
                Continuar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Progress Indicator */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Progresso</span>
              <span className="text-sm font-medium text-purple-600">3 de 5</span>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
