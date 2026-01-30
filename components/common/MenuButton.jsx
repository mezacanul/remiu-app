import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Button from './Button';
import { Ellipsis, EllipsisVertical } from 'lucide-react-native';
import { useState } from 'react';

const styles = StyleSheet.create({
  buttonsContainer: {
    flexDirection: 'row',
    gap: 10,
    position: 'relative',
  },
  menuOptionsContainer: {
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: 'white',
    zIndex: 1000,
    position: 'absolute',
    top: 35,
    right: 5,
    boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.2)',
  },
});

export default function MenuButton({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <View style={styles.buttonsContainer}>
      <TouchableOpacity onPress={() => setIsMenuOpen(!isMenuOpen)}>
        <EllipsisVertical size={28} color="black" />
      </TouchableOpacity>
      {/* <Button
        icon={<EllipsisVertical size={20} color="white" />}
        onPress={() => setIsMenuOpen(!isMenuOpen)}
      /> */}

      {isMenuOpen && (
        <View style={styles.menuOptionsContainer}>{children}</View>
      )}
    </View>
  );
}
