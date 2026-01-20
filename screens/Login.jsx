import { useNavigation } from '@react-navigation/native';
import { loadHook } from 'lattice-design';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Button from '../components/common/Button';
import Logo from '../components/common/Logo';

export default function Login() {
  return (
    <View style={styles.container}>
      <Logo size="md" />
      <LoginForm />
    </View>
  );
}

function LoginForm() {
  const navigation = useNavigation();
  const [user, setUser] = loadHook('useUser');
  const [form, setForm] = useState({
    phone: '',
  });

  const handleLogin = () => {
    setUser({
      phone: form.phone,
    });
    navigation.navigate('Home');
  };

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={10}
        returnKeyType="done"
        placeholder="Teléfono"
        placeholderTextColor="gray"
        value={form.phone}
        onChangeText={text => setForm({ ...form, phone: text })}
      />
      <Button
        style={styles.button}
        title="Iniciar sesión"
        onPress={handleLogin}
        disabled={form.phone === ''}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  form: {
    gap: 10,
    width: '60%',
    marginHorizontal: 'auto',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 8,
    borderRadius: 5,
  },
});
