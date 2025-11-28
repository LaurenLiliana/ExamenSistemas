export interface Cliente {
  nombre: string;
  cedula: string;
  email: string;
  telefono: string;
}

export interface LoanData {
  cliente: Cliente;
  monto: number;
  tasaInteres: number;
  plazo: number;
  comisionPorcentaje: number;
  svsdPorcentaje: number;
  fechaDesembolso: string;
}

export interface LoanData {
  monto: number;
  tasaInteres: number; 
  plazo: number;
  comisionPorcentaje: number;
  svsdPorcentaje: number;
  fechaDesembolso: string;
}

export interface Cuota {
  numero: number;
  fecha: string;
  dias: number;
  interes: number;
  principal: number;
  svsd: number;
  cuotaSinSeguro: number;
  cuotaConSeguro: number;
  saldoPrincipal: number;
}

export interface AmortizationPlan {
  cliente: Cliente; 
  cuotas: Cuota[];
  cuotaNivelada: number;
  tcea: number;
}