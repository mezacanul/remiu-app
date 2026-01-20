import { StyleSheet, TextInput } from 'react-native';

export default function InputBox({
  placeholder,
  value,
  onChangeText,
  keyboardType,
  placeholderTextColor,
  style,
}) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholderTextColor={placeholderTextColor}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 8,
  },
});
