import { motion } from "motion/react";
import { 
  QrCode, 
  User, 
  ShieldCheck, 
  Calendar,
  CheckCircle2,
  AlertCircle,
  Save
} from "lucide-react";
import { QRCodeSVG } from 'qrcode.react';
import { SectionHeader, BentoCard, Badge, ActionButton } from "../components/UI";
import { useFAB } from "../contexts/FABContext";
import { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const welderData = [
  { name: 'Juan P.', value: 85 },
  { name: 'Carlos R.', value: 70 },
  { name: 'Ana L.', value: 95 },
];

export default function WeldingRegistry({ scanType = 'weld' }: { scanType?: 'spool' | 'weld' }) {
  const weldingSaveAction = useMemo(() => ({
    id: 'welding-save',
    icon: Save,
    label: 'Finalizar Registro',
    variant: 'primary' as const,
    onClick: () => console.log("Finalizando registro de soldadura...")
  }), []);

  useFAB(weldingSaveAction);

  // Example identifier
  const identifier = scanType === 'spool' ? "SP-4409-TX-01" : "W-001";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-12"
    >
      <SectionHeader 
        title={scanType === 'spool' ? "ESCANEO DE SPOOL" : "REGISTRO DE SOLDADURA"} 
        subtitle={scanType === 'spool' ? "Identificación y trazabilidad de spools" : "Control de calidad y trazabilidad de juntas soldadas"}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* QR Scan Entry */}
        <BentoCard className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-primary/20 bg-primary/5">
          <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center mb-8">
            <QRCodeSVG value={identifier} size={100} />
          </div>
          <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
            {scanType === 'spool' ? `Spool: ${identifier}` : `Costura: ${identifier}`}
          </h3>
          <p className="text-on-surface/60 text-sm mb-8 max-w-[200px]">
            {scanType === 'spool' ? "Apunta a la etiqueta del spool para identificarlo." : "Apunta a la etiqueta de la junta para identificarla."}
          </p>
          <button className="px-8 py-4 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-xl shadow-lg">Activar Cámara</button>
        </BentoCard>

        {/* Welding Form */}
        <BentoCard className="lg:col-span-2">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Junta: BW-001</Badge>
              <h3 className="text-xl font-black uppercase tracking-tight">Registro de Ejecución</h3>
            </div>
            <div className="flex items-center gap-2 text-primary font-black text-xs uppercase">
              <ShieldCheck className="w-4 h-4" /> QA/QC Verificado
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Personal Asignado</h4>
              <SelectField label="Soldador Principal" icon={<User className="w-4 h-4" />} value="JUAN PÉREZ (W-042)" />
              <SelectField label="Ayudante / Amolador" icon={<User className="w-4 h-4" />} value="CARLOS RUIZ (A-110)" />
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Especificaciones</h4>
              <div className="grid grid-cols-2 gap-4">
                <DataField label="WPS Aplicable" value="WPS-P1-T-01" />
                <DataField label="Material Aporte" value="ER70S-6 / E7018" />
              </div>
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                <span className="text-[10px] font-black text-on-surface/40 uppercase block mb-2">Fecha de Ejecución</span>
                <div className="flex items-center gap-2 font-bold text-sm">
                  <Calendar className="w-4 h-4 text-primary" /> 31 MAR 2026
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h4 className="text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] border-b border-slate-100 pb-2">Estado de la Junta</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatusOption active label="Soldado" icon={<CheckCircle2 className="w-5 h-5" />} color="bg-primary" />
                <StatusOption label="Pendiente" icon={<AlertCircle className="w-5 h-5" />} color="bg-slate-200" />
                <StatusOption label="Reparación" icon={<AlertCircle className="w-5 h-5" />} color="bg-secondary" />
              </div>
            </div>

            <div className="md:col-span-2 pt-6">
              <button className="w-full py-5 bg-slate-100 text-on-surface/40 text-sm font-black uppercase tracking-[0.3em] rounded-xl transition-all cursor-not-allowed">
                Registro en Proceso...
              </button>
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Welding Progress by Welder */}
      <BentoCard>
        <h3 className="text-xl font-black uppercase tracking-tight mb-8">Progreso de Soldadores</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={welderData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>
    </motion.div>
  );
}

function SelectField({ label, icon, value }: any) {
  return (
    <div className="space-y-2">
      <label className="block text-[10px] font-black text-on-surface/40 uppercase tracking-widest">{label}</label>
      <div className="w-full bg-slate-50 border-2 border-slate-100 rounded-lg px-4 py-3 flex items-center justify-between cursor-pointer hover:border-primary transition-all">
        <div className="flex items-center gap-3 font-bold text-sm">
          <span className="text-primary">{icon}</span>
          {value}
        </div>
        <div className="w-2 h-2 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function DataField({ label, value }: any) {
  return (
    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
      <span className="text-[10px] font-black text-on-surface/40 uppercase block mb-1">{label}</span>
      <span className="font-bold text-sm">{value}</span>
    </div>
  );
}

function StatusOption({ label, icon, active, color }: any) {
  return (
    <button className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all ${active ? `border-primary ${color} text-white shadow-lg` : 'border-slate-100 bg-white text-on-surface/40 hover:border-slate-200'}`}>
      {icon}
      <span className="text-xs font-black uppercase tracking-widest">{label}</span>
    </button>
  );
}

function TechnicalDetail({ label, value, italic, primary }: any) {
  return (
    <div className="flex justify-between items-end border-b border-slate-200 pb-2">
      <span className="text-on-surface/40 text-sm">{label}</span>
      <span className={`text-xl font-black ${italic ? 'italic' : ''} ${primary ? 'text-primary' : 'text-on-surface'}`}>{value}</span>
    </div>
  );
}
