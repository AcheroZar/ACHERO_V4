import { motion } from "motion/react";
import { 
  MapPin, 
  Ruler, 
  ChevronRight 
} from "lucide-react";
import { SectionHeader, BentoCard, Badge } from "../components/UI";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../firebase';

const daysOrder = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export default function Dashboard() {
  const [data, setData] = useState(daysOrder.map(day => ({ name: day, value: 0 })));

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(collection(db, 'weeklyProduction'), where('ownerId', '==', auth.currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productionData = snapshot.docs.map(doc => doc.data());
      const newData = daysOrder.map(day => {
        const dayData = productionData.find(d => d.day === day);
        return { name: day, value: dayData ? dayData.value : 0 };
      });
      setData(newData);
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <SectionHeader 
        title="MÉTRICAS DE CAMPO" 
        subtitle="Progreso de cañería y control de calidad en tiempo real"
      />

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard 
          label="Pulgadas Totales" 
          value="42.8k" 
          icon={<Ruler className="w-8 h-8"/>}
        />
        <ProgressMetric 
          label="Pendientes" 
          value="14.5k" 
          percentage={34} 
          subtext="Esperando Acción"
          color="text-secondary"
        />
        <ProgressMetric 
          label="Armadas" 
          value="12.2k" 
          percentage={82} 
          subtext="Listas para Armar"
          color="text-primary"
        />
        <ProgressMetric 
          label="Soldadas" 
          value="16.1k" 
          percentage={58} 
          subtext="Juntas Soldadas"
          color="text-primary"
        />
      </div>

      {/* Critical Lines & Site Context */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <BentoCard className="lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black tracking-tight uppercase">Líneas de Ruta Crítica</h3>
            <Badge variant="error">Alta Prioridad</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] border-b-2 border-slate-50">
                  <th className="pb-4">ID Línea</th>
                  <th className="pb-4">Estado</th>
                  <th className="pb-4">Diámetro</th>
                  <th className="pb-4">Progreso</th>
                  <th className="pb-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <CriticalLineRow id="L-400-S012-A1" status="Atrasado" diameter='12" SCH 40' progress={42} color="bg-secondary" />
                <CriticalLineRow id="L-400-S015-B2" status="En Tiempo" diameter='08" SCH 80' progress={88} color="bg-primary" />
                <CriticalLineRow id="L-210-H900-C3" status="En Tiempo" diameter='24" SCH 20' progress={65} color="bg-primary" />
              </tbody>
            </table>
          </div>
        </BentoCard>

        {/* Site Map Context */}
        <div className="bg-slate-200 rounded-xl overflow-hidden relative min-h-[400px] shadow-lg">
          <img 
            src="https://picsum.photos/seed/blueprint/800/800?grayscale" 
            alt="Site Plan" 
            className="w-full h-full object-cover opacity-40 mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-lg shadow-xl border-t-4 border-primary">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black uppercase text-on-surface/60">Área Activa: Zona 4</span>
                <MapPin className="text-secondary w-5 h-5" />
              </div>
              <h4 className="text-lg font-black leading-tight">Fase de Instalación Unidad Cracker D-12</h4>
              <div className="mt-4 flex gap-2">
                <Badge>7 Equipos Activos</Badge>
                <Badge variant="secondary">2 Alertas de Seguridad</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Production */}
      <div className="bg-slate-50 rounded-xl p-8 border border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h3 className="text-2xl font-black tracking-tight uppercase mb-1">Producción Semanal</h3>
            <p className="text-on-surface/60 text-sm font-medium">Pulgadas soldadas diarias vs objetivo</p>
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded shadow-md uppercase tracking-widest">Soldadores</button>
            <button className="px-4 py-2 bg-white text-primary text-xs font-bold rounded shadow-sm border border-slate-200 uppercase tracking-widest">Isométrico</button>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

function MetricCard({ label, value, icon }: any) {
  return (
    <BentoCard className="group">
      <div className="relative z-10">
        <span className="text-xs font-bold text-on-surface/40 uppercase tracking-widest block mb-4">{label}</span>
        <span className="text-6xl font-black text-primary leading-none">{value}</span>
      </div>
      <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
        {icon}
      </div>
    </BentoCard>
  );
}

function ProgressMetric({ label, value, percentage, subtext, color }: any) {
  return (
    <BentoCard className="group">
      <span className="text-xs font-bold text-on-surface/40 uppercase tracking-widest block mb-4">{label}</span>
      <div className="flex items-center gap-6">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90">
            <circle className="text-slate-100" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="8" />
            <circle className={color} cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="8" 
              strokeDasharray={213} strokeDashoffset={213 - (213 * percentage) / 100} 
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-black">{percentage}%</span>
          </div>
        </div>
        <div>
          <span className="text-4xl font-black text-on-surface">{value}</span>
          <p className={`text-[10px] font-bold ${color} uppercase`}>{subtext}</p>
        </div>
      </div>
    </BentoCard>
  );
}

function CriticalLineRow({ id, status, diameter, progress, color }: any) {
  return (
    <tr className="group hover:bg-slate-50 transition-colors">
      <td className="py-6 font-black text-sm">{id}</td>
      <td className="py-6">
        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold ${status === 'Atrasado' ? 'text-secondary' : 'text-primary'} uppercase`}>
          <span className={`w-2 h-2 rounded-full ${status === 'Atrasado' ? 'bg-secondary animate-pulse' : 'bg-primary'}`} />
          {status}
        </span>
      </td>
      <td className="py-6 font-mono text-sm">{diameter}</td>
      <td className="py-6 w-48">
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div className={`${color} h-full`} style={{ width: `${progress}%` }} />
        </div>
      </td>
      <td className="py-6 text-right">
        <button className="p-2 bg-primary/5 text-primary rounded-lg hover:bg-primary hover:text-white transition-all">
          <ChevronRight className="w-5 h-5" />
        </button>
      </td>
    </tr>
  );
}
