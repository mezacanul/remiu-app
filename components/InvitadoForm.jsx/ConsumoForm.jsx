import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import mainStyles from '../../styles/mainStyles';
import Button from '../common/Button';
import CantidadInput from '../common/CantidadInput';

export default function ConsumoForm({ setIsAdding }) {
  const [form, setForm] = useState({
    producto: '',
    cantidad: '',
    precio: '',
  });

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>{'Nuevo Consumo'}</Text>
      <View style={styles.formRow}>
        <TextInput
          style={[mainStyles.inputBox, { width: '48%' }]}
          placeholder="Nombre del producto"
          placeholderTextColor="gray"
          value={form.producto}
          onChangeText={text => setForm({ ...form, producto: text })}
        />
        <View style={{ width: '48%', alignItems: 'center' }}>
          <CantidadInput
            value={form.cantidad}
            onChangeText={text => setForm({ ...form, cantidad: text })}
          />
        </View>
      </View>

      <View style={[styles.formRow]}>
        <TextInput
          style={[mainStyles.inputBox, { width: '48%', textAlign: 'center' }]}
          placeholder="Precio"
          placeholderTextColor="gray"
          value={form.precio}
          keyboardType="numeric"
          returnKeyType="done"
          onChangeText={text => setForm({ ...form, precio: text })}
        />

        <Text
          style={[
            styles.totalText,
            {
              // width: 100,
              textAlign: 'right',
              width: '48%',
              textAlign: 'center',
              color: 'blue',
              fontSize: 18,
              fontWeight: 'bold',
            },
          ]}
        >
          {/* {'$1,500.00'} */}
          {'$ --'}
        </Text>
      </View>

      <View style={[styles.totalRow, { gap: '2%' }]}>
        <Button
          title="Cancelar"
          onPress={() => setIsAdding(false)}
          style={styles.button}
        />
        <Button title="Agregar" onPress={null} style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
    gap: '2%',
    borderWidth: 2,
    borderColor: 'royalblue',
    borderRadius: 10,
    padding: 10,
    backgroundColor: 'white',
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // gap: 10,
    marginBottom: 7,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  totalText: {
    fontSize: 16,
    // fontWeight: 'bold',
  },
  button: {
    width: '48%',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: 7,
    textAlign: 'center',
  },
});
