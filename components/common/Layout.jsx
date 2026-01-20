import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from './Header';
import { useState } from 'react';
import DrawerMenu from './DrawerMenu';
import { loadHook } from 'lattice-design';

export default function Layout({ children }) {
  const [user, setUser] = loadHook('useUser');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#F3F3F3',
        paddingHorizontal: 20,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        position: 'relative',
      }}
    >
      {user.phone && (
        <Header isDrawerOpen={isDrawerOpen} setIsDrawerOpen={setIsDrawerOpen} />
      )}
      {/* <DrawerMenu
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
      /> */}

      {children}
    </View>
  );
}
