import { View, Text } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';

export default function DrawerMenu({ isDrawerOpen, setIsDrawerOpen }) {
  return (
    <Drawer
      open={isDrawerOpen}
      onOpen={() => setIsDrawerOpen(true)}
      onClose={() => setIsDrawerOpen(false)}
      drawerType="front"
      drawerPosition="right"
      renderDrawerContent={() => <DrawerContent />}
      drawerStyle={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        // width: '100%',
        // height: '100%',
        // backgroundColor: 'white',
      }}
    />
  );
}

function DrawerContent() {
  return (
    <View>
      <Text>DrawerContent</Text>
    </View>
  );
}
