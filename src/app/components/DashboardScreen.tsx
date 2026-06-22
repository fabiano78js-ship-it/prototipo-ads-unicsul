import { useState } from 'react';
import { RotateCcw, Eye, Target, Clock, TrendingUp, CheckCircle2, Circle, Sparkles } from 'lucide-react';

interface UserData {
  name: string;
  routine: string;
  perspective: string;
  goals: { text: string; completed: boolean }[];
}

interface DashboardScreenProps {
  userData: UserData;
  onUpdateGoals: (goals: { text: string; completed: boolean }[]) => void;
  onRestart: () => void;
}

export function DashboardScreen({ userData, onUpdateGoals, onRestart }: DashboardScreenProps) {
  const [goals, setGoals] = useState(userData.goals);

  const toggleGoal = (index: number) => {
    const newGoals = [...goals];
    newGoals[index].completed = !newGoals[index].completed;
    setGoals(newGoals);
    onUpdateGoals(newGoals);
  };

  const completedGoals = goals.filter(g => g.completed).length;
  const progressPercentage = (completedGoals / goals.length) * 100;

  return (
    <div className="min-h-screen p-4 sm:p-6 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">
            Bem-vindo de volta, <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{userData.name}</span>!
          </h1>
          <p className="text-lg text-gray-600">
            Seu painel de motivação e progresso
          </p>
        </div>

        {/* Progress Overview */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Progresso Geral</h2>
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {completedGoals}/{goals.length}
            </span>
          </div>
          <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {completedGoals === goals.length 
              ? '🎉 Parabéns! Todas as metas concluídas!' 
              : `Você está a ${goals.length - completedGoals} meta${goals.length - completedGoals > 1 ? 's' : ''} de completar tudo!`}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8" />
              <span className="text-3xl font-bold">{goals.length}</span>
            </div>
            <p className="text-purple-100">Metas Definidas</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8" />
              <span className="text-3xl font-bold">{Math.round(progressPercentage)}%</span>
            </div>
            <p className="text-green-100">Concluído</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Routine Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Sua Rotina</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <p className="text-gray-700 leading-relaxed">{userData.routine}</p>
            </div>
          </div>

          {/* Perspective Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Sua Perspectiva</h3>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <p className="text-gray-700 leading-relaxed">{userData.perspective}</p>
            </div>
          </div>
        </div>

        {/* Goals Card - Full Width */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">Suas Metas</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map((goal, index) => (
              <button
                key={index}
                onClick={() => toggleGoal(index)}
                className={`flex items-start gap-4 p-5 rounded-xl border-2 transition-all duration-300 text-left ${
                  goal.completed
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300 opacity-75'
                    : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md hover:scale-102'
                }`}
              >
                <div className="mt-0.5">
                  {goal.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <p className={`flex-1 ${goal.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                  {goal.text}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Motivational Message */}
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl shadow-2xl p-8 mb-6 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">Continue firme! 💪</h3>
          <p className="text-lg opacity-90 leading-relaxed">
            Você está no caminho certo para redescobrir e conquistar seus sonhos. Cada pequeno passo importa!
          </p>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-3 bg-white text-gray-800 px-8 py-4 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            Recomeçar jornada
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Jornada completa</span>
            <span className="text-sm font-medium text-purple-600">5 de 5</span>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
            <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
            <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
            <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
            <div className="flex-1 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
