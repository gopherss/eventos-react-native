import useRegisterEvent from '@/hooks/use-register-event';
import { Picker } from '@react-native-picker/picker';
import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import 'react-native-get-random-values';

const RegisterScreen = () => {

  const { setAmount, setNote, setType, type, amount, note, handleSave } = useRegisterEvent();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Registrar Evento</Text>

        <Text style={styles.label}>Tipo de Evento</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={type} onValueChange={(val) => setType(val)}>
            <Picker.Item label="Pago (PAYMENT)" value="PAYMENT" />
            <Picker.Item label="Visita (VISIT)" value="VISIT" />
            <Picker.Item label="Recompensa (REWARD)" value="REWARD" />
          </Picker>
        </View>

        <Text style={styles.label}>Monto (Opcional)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Nota</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          value={note}
          onChangeText={setNote}
          placeholder="Detalles del evento..."
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.button} onPress={handleSave} activeOpacity={0.6}>
          <Text style={styles.buttonText}>Guardar Offline</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    padding: 16
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#1C1C1E'
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6E6E73',
    marginBottom: 6,
    marginTop: 14
  },

  pickerContainer: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    overflow: 'hidden',
    backgroundColor: '#F9F9FB'
  },

  input: {
    backgroundColor: '#F9F9FB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1C1C1E'
  },

  textArea: {
    height: 100,
    textAlignVertical: 'top'
  },

  button: {
    backgroundColor: '#007AFF',
    marginTop: 30,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16
  }
});


export default RegisterScreen;
