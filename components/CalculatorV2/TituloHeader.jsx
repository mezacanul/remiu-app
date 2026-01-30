import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import Button from '../common/Button';
import {
  ArrowLeft,
  CircleEllipsis,
  Ellipsis,
  Home,
  Pencil,
  RefreshCw,
  Save,
  SaveIcon,
  Trash2,
  X,
} from 'lucide-react-native';
import MenuButton from '../common/MenuButton';
import MenuItem from '../common/MenuItem';

export default function TituloHeader() {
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
        <MenuButton>
          <MenuItem
            title="Guardar"
            icon={<SaveIcon size={20} color="blue" />}
            onPress={() => {}}
          />
          <MenuItem
            title="Eliminar"
            icon={<Trash2 size={20} color="red" />}
            onPress={() => {}}
          />
          <MenuItem
            title="Cancelar"
            icon={<X size={20} color="black" />}
            onPress={() => {}}
          />
        </MenuButton>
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
});
