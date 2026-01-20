import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';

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
    <View>
      <TextInput
        style={styles.tituloInput}
        placeholder="(sin título)"
        value={titulo}
        onChangeText={setTitulo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tituloInput: {
    borderBottomWidth: 1,
    borderColor: 'royalblue',
    paddingVertical: 10,
    // borderRadius: 5,
    // width: '100%',
    height: 40,
    // textAlign: 'center',
    fontSize: 16,
    // fontWeight: 'bold',
  },
});
