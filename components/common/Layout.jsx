import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from './Header';
import { loadHook } from 'lattice-design';

export default function Layout({ children }) {
  const [user, setUser] = loadHook('useUser');
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#F3F3F3',
        paddingHorizontal: 20,
        paddingBottom: insets.bottom,
        position: 'relative',
      }}
    >
      {/* {user.phone && <Header />} */}
      {children}
    </View>
  );
}
