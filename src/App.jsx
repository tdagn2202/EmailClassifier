import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import PipelineMonitor from './screens/PipelineMonitor';
import PredictHistory from './screens/PredictHistory';

const AppScreens = ({ activeScreen, onNavigate }) => {
  const screens = {
    pipeline: <PipelineMonitor onNavigate={onNavigate} />,
    predict: <PredictHistory />,
  };
  return screens[activeScreen];
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState('pipeline');

  return (
    <div className="flex min-h-screen bg-[#f7f9fb] overflow-hidden">
      <Sidebar active={activeScreen} onNav={setActiveScreen} />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopBar active={activeScreen} />
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <AppScreens activeScreen={activeScreen} onNavigate={setActiveScreen} />
        </div>
      </main>
    </div>
  );
}
