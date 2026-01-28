import { View, Text, StyleSheet, TextInput } from 'react-native';
import NombreInput from '../components/InvitadoForm.jsx/NombreInput';
import ConsumoActions from '../components/InvitadoForm.jsx/ConsumoActions';
import Layout from '../components/common/Layout';

export default function InvitadoForm() {
  return (
    <Layout>
      <View style={styles.container}>
        <NombreInput />

        <ConsumoActions />
        {/* <ConsumosList /> */}
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
