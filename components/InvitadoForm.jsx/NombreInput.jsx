import { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { UserRoundPen } from 'lucide-react-native';
import Button from '../common/Button';
import { Ellipsis } from 'lucide-react-native';

export default function NombreInput() {
  const [titulo, setTitulo] = useState('');
  return (
    <View style={styles.inputContainer}>
      <View style={styles.inputWrapper}>
        <UserRoundPen size={25} color="blue" />
        <TextInput
          style={styles.tituloInput}
          placeholder="(nombre del invitado)"
          placeholderTextColor="gray"
          value={titulo}
          onChangeText={setTitulo}
        />
        <View style={styles.buttonsContainer}>
          <Button icon={<Ellipsis size={20} color="white" />} />
        </View>
      </View>
      <Text style={styles.guardadoText}>{'Actializado el 10/01/2026'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    gap: 12,
  },
  inputWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    // alignItems: 'flex-end',
    justifyContent: 'space-between',
    // gap: 20,
  },
  tituloInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: 'royalblue',
    paddingVertical: 7,
    // height: 40,
    fontSize: 18,
    marginLeft: 10,
    marginRight: 15,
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
