import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { RoutineScreen } from './components/RoutineScreen';
import { PerspectiveScreen } from './components/PerspectiveScreen';
import { GoalsScreen } from './components/GoalsScreen';
import { DashboardScreen } from './components/DashboardScreen';

export interface UserData {
  name: string;
  routine: string;
  perspective: string;
  goals: { text: string; completed: boolean }[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'routine' | 'perspective' | 'goals' | 'dashboard'>('welcome');
  const [userData, setUserData] = useState<UserData>({
    name: '',
    routine: '',
    perspective: '',
    goals: []
  });

  const updateUserData = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {currentScreen === 'welcome' && (
        <WelcomeScreen 
          onNext={(name) => {
            updateUserData({ name });
            setCurrentScreen('routine');
          }}
        />
      )}
      
      {currentScreen === 'routine' && (
        <RoutineScreen 
          userName={userData.name}
          onNext={(routine) => {
            updateUserData({ routine });
            setCurrentScreen('perspective');
          }}
          onBack={() => setCurrentScreen('welcome')}
        />
      )}
      
      {currentScreen === 'perspective' && (
        <PerspectiveScreen 
          onNext={(perspective) => {
            updateUserData({ perspective });
            setCurrentScreen('goals');
          }}
          onBack={() => setCurrentScreen('routine')}
        />
      )}
      
      {currentScreen === 'goals' && (
        <GoalsScreen 
          onNext={(goals) => {
            updateUserData({ goals: goals.map(g => ({ text: g, completed: false })) });
            setCurrentScreen('dashboard');
          }}
          onBack={() => setCurrentScreen('perspective')}
        />
      )}
      
      {currentScreen === 'dashboard' && (
        <DashboardScreen 
          userData={userData}
          onUpdateGoals={(goals) => updateUserData({ goals })}
          onRestart={() => {
            setUserData({
              name: '',
              routine: '',
              perspective: '',
              goals: []
            });
            setCurrentScreen('welcome');
          }}
        />
      )}
    </div>
  );
}
