import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { loadHook, Nexus, Singleton } from 'lattice-design';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Layout from './components/common/Layout';
// import Calculator from './screens/Calculator';
import Home from './screens/Home';
import Login from './screens/Login';
// import NuevaCuenta from './screens/NuevaCuenta';
// import Onboarding from './screens/Onboarding';
// import PreOptions from './screens/PreOptions';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { ActivityIndicator } from 'react-native';
import { INITIAL_STATES } from './utils/constants/initialStates';
import { DB_NAME, initDatabase } from './cache/db';
import { useState } from 'react';
import CalculatorV2 from './screens/CalculatorV2';

const Stack = createNativeStackNavigator();

Nexus({
  useCuentasList: Singleton(INITIAL_STATES.cuentasList),
  //   useInvitados: Singleton(INITIAL_STATES.invitados),
  //   useConsumos: Singleton(INITIAL_STATES.consumos),
  //   useProductos: Singleton(INITIAL_STATES.productos),
  useUser: Singleton(INITIAL_STATES.user),
});

export default function App() {
  const [user, setUser] = loadHook('useUser');
  const [dbReady, setDbReady] = useState(false);

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <StatusBar
        style="dark"
        backgroundColor="transparent"
        animated={true}
        translucent={true}
      />
      <SQLiteProvider
        databaseName={DB_NAME}
        useAsyncInit={true}
        onInit={async db => {
          await initDatabase(db);
          setDbReady(true);
        }}
      >
        {dbReady ? <Main /> : <ActivityIndicator />}
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}

function Main() {
  const [user, setUser] = loadHook('useUser');

  return (
    <NavigationContainer>
      <Layout>
        <Stack.Navigator
          initialRouteName={user.phone ? 'Home' : 'Login'}
          screenOptions={{
            headerShown: false,
            // animation: 'none',
          }}
          backgroundColor="transparent"
        >
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="CalculatorV2" component={CalculatorV2} />
          {/* <Stack.Screen name="NuevaCuenta" component={NuevaCuenta} />
          <Stack.Screen name="Onboarding" component={Onboarding} />
          <Stack.Screen name="PreOptions" component={PreOptions} />
          <Stack.Screen name="Calculator" component={Calculator} /> */}
        </Stack.Navigator>
      </Layout>
    </NavigationContainer>
  );
}
