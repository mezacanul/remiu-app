import { View, Text, StyleSheet } from 'react-native';
import Button from '../common/Button';
import { Share } from 'lucide-react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: 10,
  },
  calculoContainer: {
    width: '80%',
    alignItems: 'flex-end',
    // borderWidth: 1,
    gap: 10,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  totalText: {
    // textDecorationLine: 'underline',
    // fontWeight: 'bold'
  },
  totalValue: {
    fontWeight: 'bold',
    width: '45%',
    fontSize: 18,
    textAlign: 'right',
  },
  faltanteRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  faltanteText: {
    fontSize: 16,
    // fontWeight: 'bold',
    color: 'red',
  },
  balanceadoText: {
    color: 'green',
    fontWeight: '600',
    fontSize: 16,
  },
  totalInfoContainer: {
    paddingBottom: 10,
  },
  shareButton: {
    width: '20%',
  },
});

export default function TotalInfo() {
  return (
    <View style={styles.container}>
      <Button
        icon={<Share size={20} color="white" />}
        style={styles.shareButton}
        // title="Compartir"
        // onPress={() => {}}
      />
      <CalculoContainer />
    </View>
  );
}

function CalculoContainer() {
  const totalTicket = null;
  const faltante = 50;

  return (
    <View style={styles.calculoContainer}>
      {totalTicket && (
        <View style={styles.totalInfoContainer}>
          {faltante === 0 && (
            <Text style={styles.balanceadoText}>{'¡Cuenta balanceada!'}</Text>
          )}

          {faltante > 0 && (
            <View style={styles.faltanteRow}>
              <Text style={styles.faltanteText}>{'('}</Text>
              <Text
                style={[
                  styles.faltanteText,
                  { color: 'red', fontWeight: 'bold' },
                ]}
              >
                {'$500.00'}
              </Text>
              <Text style={styles.faltanteText}>{' faltante)'}</Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.totalRow}>
        <Text style={styles.totalText}>{'Total del Ticket:'}</Text>
        {/* <Text style={[styles.totalValue]}>{'$15,000.00'}</Text> */}
        <Text style={[styles.totalValue]}>{'$ --'}</Text>
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalText}>{'Total Calculado:'}</Text>
        <Text style={[styles.totalValue, { color: 'blue' }]}>
          {'$14,500.00'}
        </Text>
      </View>
    </View>
  );
}
