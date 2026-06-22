import { useState } from 'react';
import { ArrowRight, Sparkles, Target, TrendingUp } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: (name: string) => void;
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  const [name, setName] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onNext(name);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Logo/Brand */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-4">
            Recursos Reage
          </h1>
          <p className="text-xl text-gray-600">
            Redescubra seus sonhos e conquiste suas metas
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 backdrop-blur-sm bg-opacity-95">
          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mb-3">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Disciplina</h3>
              <p className="text-sm text-gray-600">Mantenha o foco na sua carreira</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Motivação</h3>
              <p className="text-sm text-gray-600">Reacenda sonhos antigos</p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Conquista</h3>
              <p className="text-sm text-gray-600">Alcance suas metas</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-lg font-semibold text-gray-800 mb-3">
                Como podemos te chamar?
              </label>
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className={`w-full px-6 py-4 text-lg rounded-xl border-2 transition-all duration-300 ${
                    isFocused 
                      ? 'border-purple-600 shadow-lg shadow-purple-100' 
                      : 'border-gray-200 shadow-sm'
                  } focus:outline-none`}
                  placeholder="Digite seu nome"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-purple-300 hover:scale-105 active:scale-95"
            >
              Começar jornada
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Progress Indicator */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Progresso</span>
              <span className="text-sm font-medium text-purple-600">1 de 5</span>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
