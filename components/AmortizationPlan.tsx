import { AmortizationPlan } from '@/constants/LoanTypes';
import React from 'react';
import { Text, View } from 'react-native';

interface AmortizationPlanProps {
  plan: AmortizationPlan | null;
}

export default function AmortizationPlanComponent({ plan }: AmortizationPlanProps) {
  if (!plan) {
    return (
      <View style={{ padding: 20 }}>
      </View>
    );
  }

  return (
    <View style={{ padding: 20, backgroundColor: 'white' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>Plan de Pagos</Text>
      
      {/* INFORMACIÓN DEL CLIENTE */}
      <View style={{ marginBottom: 15, padding: 10, backgroundColor: '#f0f0f0' }}>
        <Text style={{ fontWeight: 'bold' }}>Información del Cliente:</Text>
        <Text>Nombre: {plan.cliente.nombre}</Text>
        <Text>Cédula: {plan.cliente.cedula}</Text>
        {plan.cliente.email && <Text>Email: {plan.cliente.email}</Text>}
        {plan.cliente.telefono && <Text>Teléfono: {plan.cliente.telefono}</Text>}
      </View>

      <Text>Cuota mensual: L.{plan.cuotaNivelada}</Text>
      <Text>Total cuotas: {plan.cuotas.length}</Text>

      <Text style={{ marginTop: 15, fontWeight: 'bold' }}>Detalle de cuotas:</Text>
      
      {plan.cuotas.map((cuota) => (
        <View key={cuota.numero} style={{ marginTop: 10, padding: 10, backgroundColor: '#f0f0f0' }}>
          <Text>Cuota {cuota.numero}:</Text>
          <Text>Interes: L.{cuota.interes}</Text>
          <Text>Principal: L.{cuota.principal}</Text>
          <Text>Total: L.{cuota.cuotaConSeguro}</Text>
          <Text>Saldo: L.{cuota.saldoPrincipal}</Text>
        </View>
      ))}

      <View style={{ marginTop: 15, padding: 10, backgroundColor: '#e0e0e0' }}>
        <Text style={{ fontWeight: 'bold' }}>Resumen:</Text>
        <Text>Total intereses: L.{plan.cuotas.reduce((sum, c) => sum + c.interes, 0).toFixed(2)}</Text>
        <Text>Total a pagar: L.{plan.cuotas.reduce((sum, c) => sum + c.cuotaConSeguro, 0).toFixed(2)}</Text>
      </View>
    </View>
  );
}