import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import AmortizationPlan from '../components/AmortizationPlan';
import LoanForm from '../components/LoanForm';
import { useLoanCalculator } from '../hooks/useLoanCalculator';

export default function LoanCalculator() {
  const { plan, loading, calcularPlan } = useLoanCalculator();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 }}>
          Calculadora de Prestamos
        </Text>
      </View>

      <LoanForm onCalculate={calcularPlan} loading={loading} />
      
      <AmortizationPlan plan={plan} />
    </ScrollView>
  );
}