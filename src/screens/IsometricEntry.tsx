import { motion } from "motion/react";
import { 
  Plus, 
  Camera, 
  FileUp, 
  Save, 
  X,
  History,
  Table
} from "lucide-react";
import { SectionHeader, BentoCard, Badge, InputField, Accordion } from "../components/UI";
import { useFAB } from "../contexts/FABContext";
import React, { useMemo, useState } from 'react';
import { db, auth } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function IsometricEntry() {
  const [formData, setFormData] = useState({
    isometricNumber: "",
    processLine: "",
    revision: "",
    area: "",
    diameter: "",
    material: "",
    rating: "",
    weldType: "",
    jointNumber: "",
    welderId: "",
    notes: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      alert("Debes iniciar sesión para guardar.");
      return;
    }
    try {
      await addDoc(collection(db, "isometrics"), {
        ...formData,
        ownerId: auth.currentUser.uid,
        createdAt: new Date().toISOString()
      });
      alert("Guardado exitosamente");
      setFormData({
        isometricNumber: "",
        processLine: "",
        revision: "",
        area: "",
        diameter: "",
        material: "",
        rating: "",
        weldType: "",
        jointNumber: "",
        welderId: "",
        notes: ""
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "isometrics");
    }
  };

  const isometricSaveAction = useMemo(() => ({
    id: 'isometric-save',
    icon: Save,
    label: 'Guardar Plano',
    variant: 'primary' as const,
    onClick: handleSubmit
  }), [formData]);

  useFAB(isometricSaveAction);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-12"
    >
      <SectionHeader 
        title="INGRESO DE ISOMÉTRICOS" 
        subtitle="Carga de planos técnicos y especificaciones de diseño"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Entry Options */}
        <div className="space-y-6">
          <BentoCard className="border-l-4 border-primary">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <Plus className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight">Carga Manual</h3>
            </div>
            <p className="text-sm text-on-surface/60 mb-6">Ingresa los datos del plano campo por campo para máxima precisión.</p>
            <button className="w-full py-3 bg-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded shadow-lg">Iniciar Formulario</button>
          </BentoCard>

          <BentoCard className="border-l-4 border-secondary">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight">OCR Inteligente</h3>
            </div>
            <p className="text-sm text-on-surface/60 mb-6">Toma una foto o sube un PDF para extraer datos automáticamente.</p>
            <button className="w-full py-3 border-2 border-secondary text-secondary text-xs font-black uppercase tracking-[0.2em] rounded hover:bg-secondary hover:text-white transition-all">Escanear Plano</button>
          </BentoCard>

          <BentoCard className="bg-slate-900 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/10 text-white rounded-xl">
                <FileUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight">Importación Masiva</h3>
            </div>
            <p className="text-sm text-white/60 mb-6">Sube un archivo Excel o CSV con múltiples líneas e isométricos.</p>
            <button className="w-full py-3 bg-white text-slate-900 text-xs font-black uppercase tracking-[0.2em] rounded">Subir Archivo</button>
          </BentoCard>

          <BentoCard className="border-t-4 border-secondary">
            <div className="flex items-center gap-3 mb-6">
              <History className="text-secondary w-5 h-5" />
              <h4 className="font-black text-on-surface uppercase tracking-tight">Registros Recientes</h4>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-50 p-3 rounded flex items-center justify-between border border-slate-100">
                  <div>
                    <p className="text-[10px] font-black text-primary uppercase">L-400-FG-00{i}</p>
                    <p className="text-sm font-medium text-on-surface">Hoja 0{i} - SP-1{i}</p>
                  </div>
                  <span className="text-[10px] text-on-surface/40">hace {i * 2}m</span>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>

        {/* Form Area */}
        <BentoCard className="lg:col-span-2">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <h3 className="text-xl font-black uppercase tracking-tight">Detalles del Isométrico</h3>
            </div>
            <Badge>Borrador</Badge>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Accordion title="Datos Generales" defaultOpen={true}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Número de Isométrico" name="isometricNumber" value={formData.isometricNumber} onChange={handleInputChange} placeholder="ISO-400-S012-01" />
                <InputField label="Línea de Proceso" name="processLine" value={formData.processLine} onChange={handleInputChange} placeholder="L-400-S012-A1" />
                <InputField label="Revisión" name="revision" value={formData.revision} onChange={handleInputChange} placeholder="REV. 02" />
                <InputField label="Área / Planta" name="area" value={formData.area} onChange={handleInputChange} placeholder="UNIDAD CRACKER - ZONA 4" />
              </div>
            </Accordion>
            <Accordion title="Especificaciones Técnicas">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField label="Diámetro Principal" name="diameter" value={formData.diameter} onChange={handleInputChange} placeholder='12"' />
                <InputField label="Material" name="material" value={formData.material} onChange={handleInputChange} placeholder="A106 GR.B" />
                <InputField label="Rating" name="rating" value={formData.rating} onChange={handleInputChange} placeholder="300#" />
                <InputField label="Tipo de Soldadura" name="weldType" value={formData.weldType} onChange={handleInputChange} placeholder="BW" />
                <InputField label="Número de Junta" name="jointNumber" value={formData.jointNumber} onChange={handleInputChange} placeholder="J-001" />
                <InputField label="ID Soldador" name="welderId" value={formData.welderId} onChange={handleInputChange} placeholder="W-99" />
              </div>
            </Accordion>
            <Accordion title="Notas">
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-4 text-sm font-bold focus:border-primary outline-none transition-all min-h-[120px] placeholder:text-on-surface/20"
                placeholder="Especificaciones adicionales, requerimientos de PWHT, etc."
              />
            </Accordion>
            <div className="flex justify-end gap-4 pt-6 border-t border-slate-100">
              <button type="button" className="px-8 py-4 flex items-center gap-2 text-on-surface/40 hover:text-secondary text-xs font-black uppercase tracking-widest transition-all">
                <X className="w-4 h-4" /> Cancelar
              </button>
              <button type="submit" className="px-10 py-4 bg-primary text-white flex items-center gap-2 text-xs font-black uppercase tracking-widest rounded-xl transition-all">
                <Save className="w-4 h-4" /> Guardar Plano
              </button>
            </div>
          </form>
        </BentoCard>
      </div>
    </motion.div>
  );
}
