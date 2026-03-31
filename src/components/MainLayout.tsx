import { ReactNode, useState } from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  QrCode, 
  FileEdit, 
  BarChart3, 
  Menu,
  Wrench
} from "lucide-react";
import { useFABActions } from "../contexts/FABContext";
import { ActionButton } from "./UI";

interface MainLayoutProps {
  children: ReactNode;
  activeScreen: string;
  onNavigate: (screen: any, scanType?: 'spool' | 'weld') => void;
}

export default function MainLayout({ children, activeScreen, onNavigate }: MainLayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);
  const contextualActions = useFABActions();

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-primary"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-black text-primary tracking-tighter uppercase">ACHERO_V4</h1>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex gap-8">
            <NavButton active={activeScreen === 'dashboard'} onClick={() => onNavigate('dashboard')} label="Dashboard" />
            <NavButton active={activeScreen === 'scan'} onClick={() => onNavigate('scan')} label="Soldadura" />
            <NavButton active={activeScreen === 'pipefitter'} onClick={() => onNavigate('pipefitter')} label="Cañista" />
            <NavButton active={activeScreen === 'entry'} onClick={() => onNavigate('entry')} label="Ingreso" />
            <NavButton active={activeScreen === 'reports'} onClick={() => onNavigate('reports')} label="Reportes" />
          </nav>
          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-primary/10 overflow-hidden shadow-inner">
            <img 
              src="https://picsum.photos/seed/engineer/100/100" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10 pb-32 md:pb-10">
        {children}
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex justify-around items-center px-4 pb-8 pt-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <MobileNavItem 
          active={activeScreen === 'dashboard'} 
          onClick={() => onNavigate('dashboard')} 
          icon={<LayoutDashboard className="w-6 h-6" />} 
          label="Panel" 
        />
        <MobileNavItem 
          active={activeScreen === 'scan'} 
          onClick={() => onNavigate('scan')} 
          icon={<QrCode className="w-6 h-6" />} 
          label="Soldar" 
        />
        <MobileNavItem 
          active={activeScreen === 'pipefitter'} 
          onClick={() => onNavigate('pipefitter')} 
          icon={<Wrench className="w-6 h-6" />} 
          label="Armar" 
        />
        <MobileNavItem 
          active={activeScreen === 'entry'} 
          onClick={() => onNavigate('entry')} 
          icon={<FileEdit className="w-6 h-6" />} 
          label="Ingreso" 
        />
        <MobileNavItem 
          active={activeScreen === 'reports'} 
          onClick={() => onNavigate('reports')} 
          icon={<BarChart3 className="w-6 h-6" />} 
          label="Reportes" 
        />
      </nav>

      {/* Centralized FAB Stack */}
      <div className="fixed right-6 bottom-32 lg:bottom-10 lg:right-10 z-50 flex flex-col gap-4 items-end">
        {/* Contextual Actions Registered by Screens */}
        {contextualActions.map((action) => (
          <ActionButton 
            key={action.id}
            icon={action.icon}
            label={action.label}
            variant={action.variant || 'primary'}
            onClick={action.onClick}
          />
        ))}

        {/* Global Action: Quick Scan Menu */}
        <div className="flex flex-col gap-4 items-end">
          {isFabMenuOpen && (
            <>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
                <ActionButton icon={QrCode} label="Scan Spool" onClick={() => { setIsFabMenuOpen(false); onNavigate('scan', 'spool'); }} variant="secondary" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
                <ActionButton icon={QrCode} label="Scan Weld" onClick={() => { setIsFabMenuOpen(false); onNavigate('scan', 'weld'); }} variant="secondary" />
              </motion.div>
            </>
          )}
          <button 
            onClick={() => setIsFabMenuOpen(!isFabMenuOpen)}
            className="w-14 h-14 bg-secondary text-white rounded-2xl shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group relative"
          >
            <QrCode className="w-6 h-6" />
            <div className="absolute right-full mr-4 bg-on-surface text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
              {isFabMenuOpen ? "Cerrar" : "Escaneo Rápido"}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm font-bold uppercase tracking-widest transition-all ${active ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface/40 hover:text-primary'}`}
    >
      {label}
    </button>
  );
}

function MobileNavItem({ active, onClick, icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 transition-all ${active ? 'text-primary scale-110' : 'text-on-surface/40'}`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );
}
