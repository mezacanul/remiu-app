import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import Button from '../common/Button';
import { CircleEllipsis, Ellipsis, RefreshCw, Save } from 'lucide-react-native';

export default function TituloHeader() {
  return (
    <View>
      {/* <Text>TituloHeader</Text> */}
      <TituloInput />
    </View>
  );
}

function TituloInput() {
  const [titulo, setTitulo] = useState('');
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.tituloInput}
          placeholder="(sin título)"
          placeholderTextColor="gray"
          value={titulo}
          onChangeText={setTitulo}
        />
        <View style={styles.buttonsContainer}>
          <Button icon={<Ellipsis size={20} color="white" />} />
          {/* <Button icon={<RefreshCw size={18} color="white" />} /> */}
          {/* <Button icon={<Save size={18} color="white" />} /> */}
        </View>
      </View>
      <Text style={styles.guardadoText}>{'Creado el 10/01/2026'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
  },
  inputContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 20,
  },
  tituloInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: 'royalblue',
    paddingVertical: 7,
    // height: 40,
    fontSize: 18,
  },
  guardadoText: {
    fontSize: 12,
    color: 'gray',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 5,
  },
});
