import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useState } from 'react';
import { ChevronRight, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingVertical: 30,
    width: '100%',
  },
  isEmptyText: {
    textAlign: 'center',
    // fontSize: 16,
    color: 'gray',
  },
  invitadosItem: {
    padding: 10,
    width: '100%',
    borderWidth: 1.5,
    borderColor: 'royalblue',
    borderRadius: 10,
    backgroundColor: 'white',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.2)',
  },
  invitadosListContainer: {
    width: '100%',
    gap: 10,
  },
  invitadosItemNameContainer: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'flex-end',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'blue',
  },
  invitadoName: {
    // fontWeight: 'bold',
    fontSize: 16,
    color: 'blue',
  },
});

export default function InvitadosList() {
  const [invitados, setInvitados] = useState(invitadosArr);
  // const [invitados, setInvitados] = useState([]);

  return (
    <View
      style={[
        styles.container,
        {
          height: invitados.length === 0 ? '100%' : 'auto',
          justifyContent: invitados.length === 0 ? 'center' : 'flex-start',
        },
      ]}
    >
      {invitados.length === 0 && (
        <Text style={styles.isEmptyText}>
          {'Los invitados aparecerán aquí'}
        </Text>
      )}
      {invitados.length > 0 && (
        <FlatList
          data={invitados}
          renderItem={({ item }) => <InvitadosItem invitado={item} />}
          contentContainerStyle={styles.invitadosListContainer}
        />
      )}
    </View>
  );
}

function InvitadosItem({ invitado }) {
  const navigation = useNavigation();
  function handleNavigateToInvitado() {
    navigation.navigate('InvitadoForm', { invitado });
  }

  return (
    <TouchableOpacity onPress={handleNavigateToInvitado}>
      <View style={styles.invitadosItem}>
        <View style={styles.invitadosItemNameContainer}>
          <ChevronRight size={20} color="gray" />
          <Text style={styles.invitadoName}>{invitado.name}</Text>
          {!invitado.isLocal && <Text>{'(se unió)'}</Text>}
        </View>

        {/* <ChevronRight size={20} color="gray" /> */}
        <Total />
      </View>
    </TouchableOpacity>
  );
}

function Total() {
  return <Text style={styles.total}>{'$100.00'}</Text>;
}

const invitadosArr = [
  {
    id: 1,
    name: 'Juan Perez',
    isLocal: true,
  },
  {
    id: 2,
    name: 'Maria Gomez',
    isLocal: false,
  },
  {
    id: 3,
    name: 'Pedro Rodriguez',
    isLocal: false,
  },
  {
    id: 4,
    name: 'Ana Lopez',
    isLocal: true,
  },
  {
    id: 5,
    name: 'Luis Martinez',
    isLocal: false,
  },
  {
    id: 6,
    name: 'Carlos Hernandez',
    isLocal: true,
  },
  {
    id: 7,
    name: 'Roberto Gomez',
    isLocal: false,
  },
];
