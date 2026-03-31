import { ReactNode, useState } from "react";
import { LucideIcon, ChevronDown, ChevronUp } from "lucide-react";

export function SectionHeader({ title, subtitle, category }: { title: string; subtitle?: string; category?: string }) {
  return (
    <div className="asymmetric-header mb-12">
      {category && (
        <p className="text-secondary font-bold tracking-widest text-xs uppercase mb-2">
          {category}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter leading-none">
        {title}
      </h2>
      {subtitle && (
        <p className="text-on-surface/60 mt-4 max-w-xl text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function BentoCard({ children, className = "", border = "primary", isPending = false }: { children: ReactNode; className?: string; border?: 'primary' | 'secondary'; isPending?: boolean }) {
  const bgAccent = border === 'primary' ? 'bg-primary' : 'bg-secondary';
  
  return (
    <div className={`bento-card relative overflow-hidden bg-white p-6 rounded-2xl border border-slate-100 shadow-sm ${isPending ? 'opacity-80' : ''} ${className}`}>
      <div className={`absolute top-0 left-0 w-1.5 h-full ${bgAccent}`} />
      {children}
    </div>
  );
}

export function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50">
      <button
        type="button"
        className="w-full flex justify-between items-center p-4 font-black text-xs uppercase tracking-widest text-on-surface/60 hover:text-primary transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {isOpen && <div className="p-4 bg-white border-t border-slate-100">{children}</div>}
    </div>
  );
}

export function Badge({ children, variant = 'primary' }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'error' | 'success' | 'default' }) {
  const variants = {
    primary: 'bg-blue-100 text-blue-800',
    secondary: 'bg-orange-100 text-orange-800',
    error: 'bg-red-100 text-red-800',
    success: 'bg-green-100 text-green-800',
    default: 'bg-slate-100 text-slate-600',
  };
  
  return (
    <span className={`inline-flex items-center text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function InputField({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40 ml-1">{label}</label>
      <input 
        {...props}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold text-sm focus:border-primary outline-none transition-all placeholder:text-on-surface/20"
      />
    </div>
  );
}

export function SelectField({ label, options, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40 ml-1">{label}</label>
      <select 
        {...props}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 font-bold text-sm focus:border-primary outline-none transition-all"
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

export interface ActionButtonProps {
  id?: string;
  key?: any;
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function ActionButton({ icon: Icon, label, onClick, variant = 'primary', className = "" }: ActionButtonProps) {
  const bg = variant === 'primary' ? 'bg-primary' : 'bg-secondary';
  return (
    <button 
      onClick={onClick}
      className={`group relative w-16 h-16 ${bg} text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 ${className}`}
    >
      <Icon className="w-8 h-8 group-hover:rotate-12 transition-transform" />
      <div className="absolute right-full mr-4 bg-on-surface text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
        {label}
      </div>
    </button>
  );
}
