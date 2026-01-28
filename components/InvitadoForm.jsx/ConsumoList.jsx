import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import CantidadInput from '../common/CantidadInput';

export default function ConsumosList({ items, setisadding }) {
  return (
    <View style={styles.container}>
      {items.length === 0 && (
        <Text style={styles.infoText}>
          {'Agrega tus items de consumo para comenzar'}
        </Text>
      )}
      {items.length > 0 && (
        <>
          <Text style={styles.infoText}>
            {'Haz click en un item para editarlo'}
          </Text>
          <FlatList
            data={items}
            renderItem={({ item }) => (
              <ConsumoItem consumo={item} setisadding={setisadding} />
            )}
            contentContainerStyle={styles.consumosListContainer}
          />
        </>
      )}
    </View>
  );
}

function ConsumoItem({ consumo, setisadding }) {
  // const [cantidad, setCantidad] = useState(0);
  return (
    <TouchableOpacity onPress={() => setisadding(true)}>
      <View style={styles.itemContainer}>
        <View style={styles.infoWrapper}>
          <Text style={styles.itemName}>{consumo.nombre}</Text>
          <CantidadInput value={3} onChangeText={() => {}} size="sm" />
        </View>

        <Text style={styles.itemTotal}>{'$750.00'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
    flex: 1,
  },
  infoText: {
    fontSize: 13,
    color: 'gray',
    textAlign: 'center',
  },
  consumosListContainer: {
    width: '100%',
    gap: 10,
  },
  itemContainer: {
    width: '100%',
    padding: 10,
    borderWidth: 1.5,
    borderColor: 'royalblue',
    borderRadius: 8,
    backgroundColor: 'white',
    boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.2)',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    // fontWeight: 'bold',
    // color: 'blue',
  },
  itemTotal: {
    width: '28%',
    textAlign: 'right',
    fontSize: 16,
    fontWeight: 'bold',
    color: 'blue',
  },
});
