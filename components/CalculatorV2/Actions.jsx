import { View, StyleSheet } from 'react-native';
import Button from '../common/Button';
import { Scan, UserPlus } from 'lucide-react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    gap: '2%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    width: '48%',
  },
});

export default function Actions() {
  return (
    <View style={styles.container}>
      <Button
        icon={<Scan size={20} color="white" />}
        fs={14}
        title="Escanear Ticket"
        onPress={() => {}}
        style={styles.button}
      />
      <Button
        icon={<UserPlus size={20} color="white" />}
        title="Agregar Invitado"
        fs={14}
        onPress={() => {}}
        style={styles.button}
      />
    </View>
  );
}
