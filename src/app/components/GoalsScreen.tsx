import { useState } from 'react';
import { ArrowRight, ArrowLeft, Target, Plus, X, CheckCircle2 } from 'lucide-react';

interface GoalsScreenProps {
  onNext: (goals: string[]) => void;
  onBack: () => void;
}

export function GoalsScreen({ onNext, onBack }: GoalsScreenProps) {
  const [goals, setGoals] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const addGoal = () => {
    if (currentInput.trim() && goals.length < 10) {
      setGoals([...goals, currentInput.trim()]);
      setCurrentInput('');
    }
  };

  const removeGoal = (index: number) => {
    setGoals(goals.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goals.length > 0) {
      onNext(goals);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addGoal();
    }
  };

  const exampleGoals = [
    "Completar uma certificação profissional",
    "Dedicar 30min diários ao desenvolvimento pessoal",
    "Networking com 5 profissionais da área"
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Transforme em ação 🎯
          </h2>
          <p className="text-lg text-gray-600">
            Defina metas concretas para suas ambições
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 backdrop-blur-sm bg-opacity-95">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Suas metas</h3>
            </div>
            <p className="text-gray-600 ml-15">
              Transforme suas ambições em metas alcançáveis. Seja específico e realista!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Goals List */}
            {goals.length > 0 && (
              <div className="space-y-3">
                {goals.map((goal, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 transition-all duration-300 hover:shadow-md group"
                  >
                    <div className="flex items-center justify-center w-6 h-6 border-2 border-green-500 rounded-md mt-0.5 flex-shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    </div>
                    <p className="flex-1 text-gray-800">{goal}</p>
                    <button
                      type="button"
                      onClick={() => removeGoal(index)}
                      className="p-1 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Input Field */}
            <div>
              <label htmlFor="goal" className="block font-medium text-gray-800 mb-3">
                Adicione uma meta {goals.length > 0 && `(${goals.length}/10)`}
              </label>
              <div className="flex gap-3">
                <input
                  id="goal"
                  type="text"
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className={`flex-1 px-6 py-4 text-lg rounded-xl border-2 transition-all duration-300 ${
                    isFocused 
                      ? 'border-purple-600 shadow-lg shadow-purple-100' 
                      : 'border-gray-200 shadow-sm'
                  } focus:outline-none`}
                  placeholder="Digite uma meta..."
                  disabled={goals.length >= 10}
                />
                <button
                  type="button"
                  onClick={addGoal}
                  disabled={!currentInput.trim() || goals.length >= 10}
                  className="px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Plus className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Example Suggestions */}
            {goals.length === 0 && (
              <div>
                <p className="text-sm font-medium text-gray-600 mb-3">Exemplos de metas:</p>
                <div className="space-y-2">
                  {exampleGoals.map((example, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setCurrentInput(example)}
                      className="w-full text-left px-4 py-3 bg-white text-sm text-gray-700 rounded-lg border border-gray-200 transition-all duration-200 hover:border-purple-300 hover:bg-purple-50 hover:scale-102 active:scale-95"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Success Message */}
            {goals.length > 0 && (
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-800 text-center">
                  ✓ Ótimo! Você já definiu {goals.length} meta{goals.length > 1 ? 's' : ''}.
                </p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-4">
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
                disabled={goals.length === 0}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-purple-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Finalizar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Progress Indicator */}
          <div className="mt-10 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Progresso</span>
              <span className="text-sm font-medium text-purple-600">4 de 5</span>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-300 rounded-full"></div>
              <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
              <div className="flex-1 h-2 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
