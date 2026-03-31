import { motion } from "motion/react";
import { 
  Search, 
  Filter, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Printer,
  ChevronRight,
  MoreHorizontal,
  Edit,
  Save,
  X
} from "lucide-react";
import { SectionHeader, BentoCard, Badge } from "../components/UI";
import { useState } from "react";

const initialReportsData = [
  { line: "L-400-S012-A1", spool: "SP-01", joint: "BW-01", status: "Soldada", date: "31/03/2026", area: "Unit Cracker - Zone 4" },
  { line: "L-400-S012-A1", spool: "SP-01", joint: "BW-02", status: "Soldada", date: "31/03/2026", area: "Unit Cracker - Zone 4" },
  { line: "L-400-S015-B2", spool: "SP-12", joint: "BW-01", status: "Pendiente", date: "-", area: "Unit Cracker - Zone 1" },
  { line: "L-210-H900-C3", spool: "SP-05", joint: "BW-04", status: "Reparación", date: "30/03/2026", area: "Unit Reformer - Zone 2" },
  { line: "L-210-H900-C3", spool: "SP-05", joint: "BW-05", status: "Soldada", date: "30/03/2026", area: "Unit Reformer - Zone 2" },
];

export default function Reports() {
  const [reports, setReports] = useState(initialReportsData);
  const [showRepairs, setShowRepairs] = useState(true);
  const [selectedArea, setSelectedArea] = useState("Todos");
  const [selectedLinea, setSelectedLinea] = useState("Todos");
  const [selectedSpool, setSelectedSpool] = useState("Todos");

  const handleUpdateReport = (index: number, updatedReport: any) => {
    const newReports = [...reports];
    newReports[index] = updatedReport;
    setReports(newReports);
  };

  const filteredData = reports.map((report, index) => ({ ...report, originalIndex: index })).filter(
    (report) => 
      (showRepairs || report.status !== "Reparación") &&
      (selectedArea === "Todos" || report.area === selectedArea) &&
      (selectedLinea === "Todos" || report.line === selectedLinea) &&
      (selectedSpool === "Todos" || report.spool === selectedSpool)
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <SectionHeader 
        title="TRAZABILIDAD Y REPORTES" 
        subtitle="Consulta histórica y exportación de datos de producción"
      />

      {/* Search & Filters */}
      <BentoCard>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-grow relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface/40 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Buscar por Línea, Spool o Costura..." 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl pl-12 pr-4 py-4 font-bold text-sm focus:border-primary outline-none transition-all"
              />
            </div>
            <div className="flex flex-col gap-4">
              <select 
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-slate-100 rounded-xl text-xs font-black uppercase tracking-widest text-on-surface/60 hover:border-primary focus:border-primary outline-none transition-all w-full"
              >
                <option value="Todos">Área: Todas</option>
                {Array.from(new Set(reports.map(r => r.area))).map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
              <select 
                value={selectedLinea}
                onChange={(e) => setSelectedLinea(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-slate-100 rounded-xl text-xs font-black uppercase tracking-widest text-on-surface/60 hover:border-primary focus:border-primary outline-none transition-all w-full"
              >
                <option value="Todos">Línea: Todas</option>
                {Array.from(new Set(reports.map(r => r.line))).map(line => (
                  <option key={line} value={line}>{line}</option>
                ))}
              </select>
              <select 
                value={selectedSpool}
                onChange={(e) => setSelectedSpool(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-slate-100 rounded-xl text-xs font-black uppercase tracking-widest text-on-surface/60 hover:border-primary focus:border-primary outline-none transition-all w-full"
              >
                <option value="Todos">Spool: Todos</option>
                {Array.from(new Set(reports.map(r => r.spool))).map(spool => (
                  <option key={spool} value={spool}>{spool}</option>
                ))}
              </select>
              <button className="p-4 bg-primary text-white rounded-xl shadow-lg hover:scale-105 transition-all w-full">
                <Search className="w-5 h-5 mx-auto" />
              </button>
            </div>
          </div>
          
          {/* Advanced Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-slate-100">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-on-surface/40">Rango de Fecha</label>
              <div className="flex gap-2">
                <input type="date" className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2 text-xs font-bold" />
                <input type="date" className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2 text-xs font-bold" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-on-surface/40">ID Soldador</label>
              <input type="text" placeholder="Ej: W-123" className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2 text-xs font-bold" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-on-surface/40">Tipo de Soldadura</label>
              <select className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2 text-xs font-bold">
                <option>Todos</option>
                <option>TIG</option>
                <option>MIG</option>
                <option>Electrodo</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black uppercase text-on-surface/40">Material</label>
              <select className="w-full bg-slate-50 border border-slate-100 rounded-lg p-2 text-xs font-bold">
                <option>Todos</option>
                <option>Acero Carbono</option>
                <option>Acero Inoxidable</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 justify-end">
              <label className="flex items-center gap-2 text-xs font-bold text-on-surface cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={showRepairs} 
                  onChange={(e) => setShowRepairs(e.target.checked)}
                  className="rounded text-primary focus:ring-primary"
                />
                Mostrar Reparaciones
              </label>
            </div>
          </div>
        </div>
      </BentoCard>

      {/* Results Table */}
      <BentoCard>
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-black uppercase tracking-tight">Registros Encontrados</h3>
          <div className="flex gap-2">
            <ExportButton icon={<FileSpreadsheet className="w-4 h-4" />} label="Excel" />
            <ExportButton icon={<FileText className="w-4 h-4" />} label="PDF" />
            <ExportButton icon={<Printer className="w-4 h-4" />} label="QR" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-on-surface/40 uppercase tracking-[0.2em] border-b-2 border-slate-50">
                <th className="pb-4">Línea / Isométrico</th>
                <th className="pb-4">Spool</th>
                <th className="pb-4">Junta</th>
                <th className="pb-4">Estado</th>
                <th className="pb-4">Fecha</th>
                <th className="pb-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((report) => (
                <ReportRow 
                  key={report.originalIndex} 
                  report={report} 
                  onUpdate={(updated: any) => handleUpdateReport(report.originalIndex, updated)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 flex justify-between items-center">
          <span className="text-xs font-bold text-on-surface/40 uppercase">Mostrando {filteredData.length} de {reports.length} registros</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 border-2 border-slate-100 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Anterior</button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-black uppercase tracking-widest shadow-md">Siguiente</button>
          </div>
        </div>
      </BentoCard>
    </motion.div>
  );
}

function FilterButton({ icon, label }: any) {
  return (
    <button className="px-4 py-2 bg-white border-2 border-slate-100 rounded-xl flex items-center gap-2 text-xs font-black uppercase tracking-widest text-on-surface/60 hover:border-primary hover:text-primary transition-all">
      {icon}
      {label}
    </button>
  );
}

function ExportButton({ icon, label }: any) {
  return (
    <button className="p-2 bg-slate-50 text-on-surface/60 rounded-lg hover:bg-primary hover:text-white transition-all border border-slate-100">
      {icon}
    </button>
  );
}

function ReportRow({ report, onUpdate }: any) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempReport, setTempReport] = useState(report);

  const getStatusVariant = (s: string) => {
    switch (s) {
      case 'Soldada': return 'default';
      case 'Reparación': return 'error';
      case 'Pendiente': return 'secondary';
      default: return 'default';
    }
  };

  const handleSave = () => {
    onUpdate(tempReport);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempReport(report);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <tr className="bg-slate-50">
        <td className="py-4"><span className="font-black text-sm">{tempReport.line}</span></td>
        <td className="py-4 font-mono text-sm">{tempReport.spool}</td>
        <td className="py-4 font-mono text-sm">{tempReport.joint}</td>
        <td className="py-4">
          <select 
            value={tempReport.status} 
            onChange={(e) => setTempReport({...tempReport, status: e.target.value})}
            className="text-xs font-bold border rounded p-1"
          >
            <option value="Soldada">Soldada</option>
            <option value="Reparación">Reparación</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </td>
        <td className="py-4">
          <input 
            type="text" 
            value={tempReport.date} 
            onChange={(e) => setTempReport({...tempReport, date: e.target.value})}
            className="text-xs font-bold border rounded p-1 w-24"
          />
        </td>
        <td className="py-4 text-right">
          <div className="flex gap-2 justify-end">
            <button onClick={handleSave} className="p-2 text-green-600 hover:text-green-800"><Save className="w-5 h-5" /></button>
            <button onClick={handleCancel} className="p-2 text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="group hover:bg-slate-50 transition-colors">
      <td className="py-6">
        <div className="flex flex-col">
          <span className="font-black text-sm">{report.line}</span>
          <span className="text-[10px] font-bold text-on-surface/40 uppercase">ISO-400-012</span>
        </div>
      </td>
      <td className="py-6 font-mono text-sm">{report.spool}</td>
      <td className="py-6 font-mono text-sm">{report.joint}</td>
      <td className="py-6">
        <Badge variant={getStatusVariant(report.status)}>{report.status}</Badge>
      </td>
      <td className="py-6 text-xs font-bold text-on-surface/60">{report.date}</td>
      <td className="py-6 text-right">
        <button onClick={() => setIsEditing(true)} className="p-2 text-on-surface/20 hover:text-primary transition-all">
          <Edit className="w-5 h-5" />
        </button>
      </td>
    </tr>
  );
}

function DetailSubItem({ label, value }: any) {
  return (
    <div className="flex flex-col border-l border-slate-100 pl-3 first:border-0 first:pl-0">
      <span className="text-[10px] uppercase font-bold text-on-surface/40">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}
