import { View, StyleSheet, TextInput, Text } from 'react-native';
import { useState } from 'react';
import Button from './Button';

export default function CantidadInput({ value, onChangeText, size = 'md' }) {
  // const [cantidad, setCantidad] = useState(0);

  function handleChange(type) {
    const textToNum = parseInt(value);
    console.log(textToNum);
    if (isNaN(textToNum)) {
      onChangeText('1');
      return;
    }
    if (type === '-') {
      const newValu = textToNum - 1;
      if (newValu == 0) {
        return;
      } else {
        onChangeText(newValu.toString());
      }
    } else if (type === '+') {
      onChangeText((textToNum + 1).toString());
    }
  }

  return (
    <View style={[styles(size).container]}>
      <Button
        title="-"
        onPress={() => {
          handleChange('-');
        }}
        style={styles(size).button}
      />

      {size == 'sm' && <Text style={styles(size).valueText}>{value}</Text>}
      {size == 'md' && (
        <TextInput
          style={styles(size).input}
          placeholder="0"
          placeholderTextColor="gray"
          value={value}
          onChangeText={onChangeText}
          keyboardType="numeric"
          returnKeyType="done"
        />
      )}
      <Button
        title="+"
        onPress={() => {
          handleChange('+');
        }}
        style={styles(size).button}
      />
    </View>
  );
}

// const styles = StyleSheet.create({
const styles = size => {
  return {
    container: {
      // width: '100%',
      // flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    input: {
      textAlign: 'center',
      borderBottomWidth: 1,
      borderColor: 'gray',
      fontSize: 16,
      padding: 5,
      width: 40,
      marginHorizontal: 7,
    },
    valueText: {
      fontSize: 16,
      paddingHorizontal: 5,
      fontWeight: 'bold',
      // width: 40,
      // marginHorizontal: 7,
    },
    button: {
      paddingVertical: size === 'sm' ? 2 : 3,
      paddingHorizontal: size === 'sm' ? 6 : 10,
    },
  };
};
