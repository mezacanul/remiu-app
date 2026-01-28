import { View, Text, StyleSheet } from 'react-native';

export default function TotalInfo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{'Total:'}</Text>
      <Text style={styles.value}>{'$22500.00'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 20,
    borderTopWidth: 1.5,
    borderTopColor: 'gray',
    paddingTop: 15,
  },
  text: {
    fontSize: 16,
    // fontWeight: 'bold',
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
    width: 120,
    textAlign: 'right',
  },
});
