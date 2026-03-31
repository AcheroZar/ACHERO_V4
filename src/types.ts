export interface Metric {
  label: string;
  value: string;
  percentage?: number;
  subtext?: string;
  color: string;
  icon: string;
}

export interface CriticalLine {
  id: string;
  status: 'Atrasado' | 'En Tiempo' | 'Crítico';
  diameter: string;
  progress: number;
}

export interface Joint {
  id: string;
  status: 'Armado' | 'Pendiente' | 'Soldado';
  type: string;
  diameter: string;
}

export interface Spool {
  id: string;
  joints: Joint[];
}
