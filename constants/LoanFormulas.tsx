export const calcularComision = (monto: number, porcentajeComision: number): number => {
  return monto * (porcentajeComision / 100);
};

export const calcularMontoFinanciar = (monto: number, comision: number): number => {
  return monto + comision;
};

export const calcularTasaMensual = (tasaAnual: number): number => {
  return Math.pow(1 + tasaAnual / 100, 1/12) - 1;
};

export const calcularCuotaNivelada = (montoFinanciar: number, tasaMensual: number, plazo: number): number => {
  const factor = (tasaMensual * Math.pow(1 + tasaMensual, plazo)) / (Math.pow(1 + tasaMensual, plazo) - 1);
  return montoFinanciar * factor;
};

export const calcularInteresMensual = (saldoAnterior: number, tasaAnual: number, dias: number): number => {
  return saldoAnterior * (tasaAnual / 100 / 360) * dias;
};

export const calcularSVSD = (saldoAnterior: number, porcentajeSVSD: number): number => {
  const svsd = saldoAnterior * (porcentajeSVSD / 100);
  return svsd < 2 ? 2 : svsd; 
};

export const calcularInteresMoratorio = (principalVencido: number, tasaAnual: number, diasMora: number): number => {
  return principalVencido * (tasaAnual / 100 * 0.5 / 360) * diasMora;
};

