import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Logo from './Logo';
import { TextAlignJustify } from 'lucide-react-native';

export default function Header({ isDrawerOpen, setIsDrawerOpen }) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Logo />
      <TouchableOpacity onPress={() => navigation.goBack()}>
        {/* <TouchableOpacity onPress={() => setIsDrawerOpen(!isDrawerOpen)}> */}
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
    paddingHorizontal: 10,
    // paddingTop: 10,
    paddingVertical: 10,
  },
});
