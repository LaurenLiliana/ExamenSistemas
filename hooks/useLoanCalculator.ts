import { calcularComision, calcularCuotaNivelada, calcularInteresMensual, calcularMontoFinanciar, calcularSVSD, calcularTasaMensual } from '@/constants/LoanFormulas';
import { AmortizationPlan, Cuota, LoanData } from '@/constants/LoanTypes';
import { useState } from 'react';

export const useLoanCalculator = () => {
  const [plan, setPlan] = useState<AmortizationPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const calcularPlan = (loanData: LoanData) => {
    setLoading(true);
    
    setTimeout(() => {
      const { cliente, monto, tasaInteres, plazo, comisionPorcentaje, svsdPorcentaje } = loanData;
      
      const comision = calcularComision(monto, comisionPorcentaje);

      const montoFinanciar = calcularMontoFinanciar(monto, comision);

      const tasaMensual = calcularTasaMensual(tasaInteres);
      
      const cuotaNivelada = calcularCuotaNivelada(montoFinanciar, tasaMensual, plazo);
      
      const cuotas: Cuota[] = [];
      let saldoPrincipal = montoFinanciar;
      
      for (let i = 1; i <= plazo; i++) {

        const dias = i === 1 ? 31 : 30;
     
        const interes = calcularInteresMensual(saldoPrincipal, tasaInteres, dias);
        
        const principal = cuotaNivelada - interes;

        const svsd = calcularSVSD(saldoPrincipal, svsdPorcentaje);
        
        const cuotaConSeguro = cuotaNivelada + svsd;
        
        cuotas.push({
          numero: i,
          fecha: `Mes ${i}`, 
          dias: dias,
          interes: Number(interes.toFixed(2)),
          principal: Number(principal.toFixed(2)),
          svsd: Number(svsd.toFixed(2)),
          cuotaSinSeguro: Number(cuotaNivelada.toFixed(2)),
          cuotaConSeguro: Number(cuotaConSeguro.toFixed(2)),
          saldoPrincipal: Number(saldoPrincipal.toFixed(2))
        });
        
        saldoPrincipal -= principal;
      }
      
      const tcea = Number((tasaMensual * 12 * 100).toFixed(2));
      
      setPlan({
        cliente, 
        cuotas,
        cuotaNivelada: Number(cuotaNivelada.toFixed(2)),
        tcea
      });
      setLoading(false);
    }, 1500);
  };

  return { plan, loading, calcularPlan };
};