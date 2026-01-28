import { View, StyleSheet, TextInput, Text, FlatList } from 'react-native';
import Button from '../common/Button';
import { useState } from 'react';
import ConsumoForm from './ConsumoForm';
import TotalInfo from './Totalnfo';
import ConsumosList from './ConsumoList';

export default function ConsumoActions() {
  const [isAdding, setIsAdding] = useState(false);
  const [items, setItems] = useState(consumoArr);
  // const [items, setItems] = useState([]);

  function handleAddConsumo() {
    setIsAdding(true);
  }

  return (
    <View style={styles.actionsContainer}>
      <View style={styles.consumosContainer}>
        {!isAdding && (
          <Button title="+ Agregar consumo" onPress={handleAddConsumo} />
        )}
        {isAdding && <ConsumoForm setIsAdding={setIsAdding} />}

        {!isAdding && <ConsumosList items={items} setisadding={setIsAdding} />}
        {/* <ConsumosList items={items} setisadding={setIsAdding} /> */}
      </View>

      <TotalInfo />
    </View>
  );
}

const styles = StyleSheet.create({
  actionsContainer: {
    width: '100%',
    paddingVertical: 20,
    flex: 1,
  },
  consumosContainer: {
    width: '100%',
    gap: 20,
    flex: 1,
  },
});

const consumoArr = [
  {
    id: 1,
    nombre: 'Alitas BBQ',
    cantidad: 1,
    precio: 150,
  },
  {
    id: 2,
    nombre: 'Extra Ranch',
    cantidad: 3,
    precio: 30,
  },
  {
    id: 3,
    nombre: 'Cerveza Corona',
    cantidad: 4,
    precio: 40,
  },
  {
    id: 4,
    nombre: 'Tequila Reposado',
    cantidad: 1,
    precio: 120,
  },
  {
    id: 5,
    nombre: 'Ensalada César',
    cantidad: 1,
    precio: 180,
  },
  {
    id: 6,
    nombre: 'Limonada de fresa',
    cantidad: 2,
    precio: 85,
  },
];
