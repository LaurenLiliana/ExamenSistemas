import { Cliente, LoanData } from '@/constants/LoanTypes';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';


interface LoanFormProps {
  onCalculate: (loanData: LoanData) => void;
  loading: boolean;
}

export default function LoanForm({ onCalculate, loading }: LoanFormProps) {
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [monto, setMonto] = useState('');
  const [tasa, setTasa] = useState('');
  const [plazo, setPlazo] = useState('');

  const [errores, setErrores] = useState({
    nombre: '',
    cedula: '',
    email: '',
    telefono: '',
    monto: '',
    tasa: '',
    plazo: ''
  });

  const validarFormulario = () => {
    const nuevosErrores = {
      nombre: '',
      cedula: '',
      email: '',
      telefono: '',
      monto: '',
      tasa: '',
      plazo: ''
    };

    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio';
    } else if (nombre.trim().length < 3) {
      nuevosErrores.nombre = 'Mínimo 3 caracteres';
    }

    if (!cedula.trim()) {
      nuevosErrores.cedula = 'La cédula es obligatoria';
    } else if (!/^\d{13}$/.test(cedula)) {
      nuevosErrores.cedula = 'La cédula debe tener 13 dígitos';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nuevosErrores.email = 'Email no válido';
    }

    if (telefono && !/^\d{8}$/.test(telefono)) {
      nuevosErrores.telefono = 'El teléfono debe tener 8 dígitos';
    }

    if (!monto) {
      nuevosErrores.monto = 'El monto es obligatorio';
    } else if (Number(monto) <= 0) {
      nuevosErrores.monto = 'El monto debe ser mayor a 0';
    }

    if (!tasa) {
      nuevosErrores.tasa = 'La tasa es obligatoria';
    } else if (Number(tasa) <= 0) {
      nuevosErrores.tasa = 'La tasa debe ser mayor a 0';
    }

    if (!plazo) {
      nuevosErrores.plazo = 'El plazo es obligatorio';
    } else if (Number(plazo) <= 0 || !Number.isInteger(Number(plazo))) {
      nuevosErrores.plazo = 'El plazo debe ser un número entero positivo';
    }

    setErrores(nuevosErrores);
    return !Object.values(nuevosErrores).some(error => error !== '');
  };

  const handleCalculate = () => {
    if (!validarFormulario()) {
      return;
    }

    const cliente: Cliente = {
      nombre: nombre.trim(),
      cedula: cedula.trim(),
      email: email.trim(),
      telefono: telefono.trim()
    };

    const loanData: LoanData = {
      cliente,
      monto: Number(monto),
      tasaInteres: Number(tasa),
      plazo: Number(plazo),
      comisionPorcentaje: 2,
      svsdPorcentaje: 0.16,
      fechaDesembolso: new Date().toISOString().split('T')[0]
    };
    
    onCalculate(loanData);
  };

  const limpiarError = (campo: string) => {
    setErrores(prev => ({ ...prev, [campo]: '' }));
  };

  return (
    <ScrollView style={{ padding: 20, backgroundColor: 'white' }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>Datos del Cliente</Text>

      <View style={{ marginBottom: 15 }}>
        <Text>Nombre completo:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.nombre ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={nombre}
          onChangeText={(text) => {
            setNombre(text);
            limpiarError('nombre');
          }}
        />
        {errores.nombre ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.nombre}</Text> : null}
      </View>

      <View style={{ marginBottom: 15 }}>
        <Text>Cedula:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.cedula ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={cedula}
          onChangeText={(text) => {
            setCedula(text.replace(/[^0-9]/g, '')); 
            limpiarError('cedula');
          }}
          keyboardType="numeric"
          maxLength={13}
        />
        {errores.cedula ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.cedula}</Text> : null}
      </View>

      <View style={{ marginBottom: 15 }}>
        <Text>Email:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.email ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            limpiarError('email');
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errores.email ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.email}</Text> : null}
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text>Teléfono:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.telefono ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={telefono}
          onChangeText={(text) => {
            setTelefono(text.replace(/[^0-9]/g, '')); 
            limpiarError('telefono');
          }}
          keyboardType="phone-pad"
          maxLength={8}
        />
        {errores.telefono ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.telefono}</Text> : null}
      </View>

      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 15, marginTop: 10 }}>Datos del Préstamo</Text>

      <View style={{ marginBottom: 15 }}>
        <Text>Monto del prestamo:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.monto ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={monto}
          onChangeText={(text) => {
            setMonto(text.replace(/[^0-9]/g, '')); 
            limpiarError('monto');
          }}
          keyboardType="numeric"
        />
        {errores.monto ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.monto}</Text> : null}
      </View>

      <View style={{ marginBottom: 15 }}>
        <Text>% de interés anual:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.tasa ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={tasa}
          onChangeText={(text) => {
            setTasa(text.replace(/[^0-9.]/g, '')); 
            limpiarError('tasa');
          }}
          keyboardType="decimal-pad"
        />
        {errores.tasa ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.tasa}</Text> : null}
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text>Plazo en meses:</Text>
        <TextInput
          style={{ 
            borderWidth: 1, 
            borderColor: errores.plazo ? 'red' : 'gray', 
            padding: 10, 
            marginTop: 5 
          }}
          value={plazo}
          onChangeText={(text) => {
            setPlazo(text.replace(/[^0-9]/g, '')); 
            limpiarError('plazo');
          }}
          keyboardType="numeric"
        />
        {errores.plazo ? <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>{errores.plazo}</Text> : null}
      </View>

      <TouchableOpacity
        style={{ backgroundColor: 'gray', padding: 15, borderRadius: 5 }}
        onPress={handleCalculate}
        disabled={loading}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Calculando...' : 'Calcular'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}