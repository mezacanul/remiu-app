import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Logo from './Logo';
import { TextAlignJustify } from 'lucide-react-native';
import { loadHook } from 'lattice-design';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Header({ navigation }) {
  const [user, setUser] = loadHook('useUser');
  const insets = useSafeAreaInsets();
  // const [isDrawerOpen, setIsDrawerOpen] = loadHook('useIsDrawerOpen');
  // const navigation = useNavigation();

  if (!user.phone) {
    return <></>;
  }

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 10,
          paddingBottom: 10,
          paddingHorizontal: 20,
        },
      ]}
    >
      <Logo />
      {/* <TouchableOpacity onPress={() => navigation.goBack()}> */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <TextAlignJustify
          //   name="person-circle-sharp"
          size={25}
          //   color="blue"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
