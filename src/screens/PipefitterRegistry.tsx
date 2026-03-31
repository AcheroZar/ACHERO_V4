import { motion } from "motion/react";
import { 
  QrCode, 
  Plus, 
  Save, 
  Wrench, 
  Settings2,
  CheckCircle2,
  Clock
} from "lucide-react";
import { QRCodeSVG } from 'qrcode.react';
import { SectionHeader, BentoCard, Badge, InputField } from "../components/UI";
import { useFAB } from "../contexts/FABContext";
import { useMemo } from 'react';

export default function PipefitterRegistry() {
  const pipefitterSaveAction = useMemo(() => ({
    id: 'pipefitter-save',
    icon: Save,
    label: 'Guardar Registro',
    variant: 'primary' as const,
    onClick: () => console.log("Guardando registro de cañista...")
  }), []);

  useFAB(pipefitterSaveAction);

  // Example identifier for the spool
  const spoolId = "SP-4409-TX-01";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <SectionHeader 
        title="REGISTRO DE CAÑISTA" 
        subtitle="Control táctico de armado y habilitado de spools"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Scanner Section */}
        <div className="lg:col-span-4">
          <BentoCard className="bg-secondary text-white h-full flex flex-col items-center justify-center text-center p-12">
            <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center mb-6">
              <QRCodeSVG value={spoolId} size={100} />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Spool: {spoolId}</h3>
            <p className="text-white/70 text-sm font-medium mb-8 leading-relaxed">
              Escanea este código QR para identificar el spool en otras estaciones.
            </p>
            <button className="w-full py-4 bg-primary text-white font-black rounded-xl shadow-xl hover:scale-105 transition-all uppercase tracking-widest text-sm">
              Activar Cámara
            </button>
          </BentoCard>
        </div>

        {/* General Data */}
        <div className="lg:col-span-8">
          <BentoCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Fecha de Registro" type="date" defaultValue="2026-03-31" />
              <InputField label="Cuño de Operador" placeholder="C-742-ALPHA" />
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40 ml-1">Material Base</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border-2 border-slate-100">
                  <Wrench className="text-primary w-5 h-5" />
                  <span className="font-bold text-sm">A106 Grade B</span>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40 ml-1">Complemento</label>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border-2 border-slate-100">
                  <Settings2 className="text-primary w-5 h-5" />
                  <span className="font-bold text-sm">ASTM A234 WPB</span>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Joint Registry */}
      <section className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-3xl font-black text-on-surface tracking-tight uppercase">Registro de Costuras</h3>
            <p className="text-on-surface/40 font-bold text-xs uppercase tracking-widest mt-1">Spool ID: SP-4409-TX-01</p>
          </div>
          <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:scale-105 transition-all">
            <Plus className="w-5 h-5" />
            Nueva Costura
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CosturaCard id="W-001" type="Butt Weld" diameter='6" SCH 40' status="Armado" />
          <CosturaCard id="W-002" type="Fillet Weld" diameter='2" SCH 80' status="Pendiente" />
          <CosturaCard id="W-003" type="Butt Weld" diameter='6" SCH 40' status="Pendiente" />
        </div>
      </section>
    </motion.div>
  );
}

function CosturaCard({ id, type, diameter, status }: any) {
  const isPending = status === 'Pendiente';
  
  return (
    <BentoCard className={isPending ? 'opacity-70' : ''}>
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest text-on-surface/40">ID Costura</span>
          <h4 className="text-xl font-black text-primary">{id}</h4>
        </div>
        <Badge variant={isPending ? 'secondary' : 'default'}>
          {status === 'Armado' ? <CheckCircle2 className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
          {status}
        </Badge>
      </div>
      
      <div className="space-y-3 mb-8">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-on-surface/40 uppercase">Tipo</span>
          <span>{type}</span>
        </div>
        <div className="flex justify-between text-xs font-bold">
          <span className="text-on-surface/40 uppercase">Diámetro</span>
          <span>{diameter}</span>
        </div>
      </div>

      <button className={`w-full py-3 rounded-lg font-black text-[10px] uppercase tracking-[0.2em] transition-all ${
        isPending 
          ? 'bg-primary text-white shadow-md hover:shadow-lg' 
          : 'bg-slate-100 text-on-surface/60 hover:bg-slate-200'
      }`}>
        {isPending ? 'Registrar Armado' : 'Ver Detalles'}
      </button>
    </BentoCard>
  );
}
