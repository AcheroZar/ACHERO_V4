/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import MainLayout from "./components/MainLayout";
import Dashboard from "./screens/Dashboard";
import IsometricEntry from "./screens/IsometricEntry";
import WeldingRegistry from "./screens/WeldingRegistry";
import PipefitterRegistry from "./screens/PipefitterRegistry";
import Reports from "./screens/Reports";
import { FABProvider } from "./contexts/FABContext";

type Screen = 'dashboard' | 'scan' | 'entry' | 'reports' | 'pipefitter';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [scanType, setScanType] = useState<'spool' | 'weld'>('weld');

  const handleNavigate = (screen: Screen, scanType?: 'spool' | 'weld') => {
    setActiveScreen(screen);
    if (scanType) {
      setScanType(scanType);
    }
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'dashboard': return <Dashboard />;
      case 'scan': return <WeldingRegistry scanType={scanType} />;
      case 'entry': return <IsometricEntry />;
      case 'reports': return <Reports />;
      case 'pipefitter': return <PipefitterRegistry />;
      default: return <Dashboard />;
    }
  };

  return (
    <FABProvider>
      <MainLayout activeScreen={activeScreen} onNavigate={handleNavigate}>
        {renderScreen()}
      </MainLayout>
    </FABProvider>
  );
}
