import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  menuItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    // backgroundColor: 'white',
    padding: 10,
    width: 120,
  },
  text: {
    fontSize: 15,
    // fontWeight: 'bold',
  },
});

export default function MenuItem({ title, icon, onPress }) {
  return (
    <TouchableOpacity style={styles.menuItemContainer} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
      {icon && icon}
    </TouchableOpacity>
  );
}
