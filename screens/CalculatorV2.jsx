import { StyleSheet, View } from 'react-native';
import InvitadosList from '../components/CalculatorV2/InvitadosList';
import TotalInfo from '../components/CalculatorV2/TotalInfo';
import Actions from '../components/CalculatorV2/Actions';
import TituloHeader from '../components/CalculatorV2/TituloHeader';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    gap: 20,
    paddingVertical: 10,
  },
});

export default function CalculatorV2() {
  return (
    <View style={styles.container}>
      <TituloHeader />
      <Actions />
      <InvitadosList />
      <TotalInfo />
    </View>
  );
}
