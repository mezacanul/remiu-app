import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { loadHook } from 'lattice-design';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import React, { useEffect } from 'react';
import mainStyles from '../../styles/mainStyles';
import { HomeIcon, UserIcon } from 'lucide-react-native';

export default function DrawerMenu({ navigation, state }) {
  const insets = useSafeAreaInsets();
  const currentRoute = state.routes[state.index].name;

  useEffect(() => {
    console.log('currentRoute', currentRoute);
  }, [currentRoute]);

  return (
    <View
      style={[
        styles.menuContainer,
        {
          paddingTop: insets.top + 30,
          // paddingBottom: insets.bottom,
        },
      ]}
    >
      <DrawerItem
        title="Inicio"
        icon={<HomeIcon />}
        routeName="Home"
        navigation={navigation}
        currentRoute={currentRoute}
      />
      <DrawerItem
        title="Perfil"
        icon={<UserIcon />}
        routeName="Perfil"
        navigation={navigation}
        currentRoute={currentRoute}
      />
      {/* <DrawerItem title="Calculator" routeName="Calculator" navigation={navigation} /> */}
    </View>
  );
}

function DrawerItem({ title, icon, routeName, navigation, currentRoute }) {
  function handlePress() {
    navigation.navigate(routeName);
  }
  return (
    <TouchableOpacity onPress={handlePress}>
      <View
        style={[
          styles.itemContainer,
          currentRoute === routeName && styles.activeItem,
          // mainStyles.shadowSm
        ]}
      >
        {React.cloneElement(icon, {
          size: 22,
          color: currentRoute === routeName ? 'blue' : 'black',
        })}
        <Text
          style={[
            styles.itemText,
            currentRoute === routeName && styles.activeItemText,
          ]}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    gap: 12,
    flex: 1,
    paddingHorizontal: 20,
  },
  itemContainer: {
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    // backgroundColor: 'lightcyan',
    // borderWidth: 3,
    // borderColor: 'royalblue',
  },
  activeItem: {
    backgroundColor: '#cfdbfa',
  },
  activeItemText: {
    color: 'blue',
  },
  itemText: {
    fontSize: 18,
    // color: 'gray',
    fontWeight: '600',
  },
});
