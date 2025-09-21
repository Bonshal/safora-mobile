
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { TouristLoginScreen } from './screens/TouristLoginScreen';
import { AdminLoginScreen } from './screens/AdminLoginScreen';
import { TouristRegistrationScreen } from './screens/TouristRegistrationScreen';
import { TouristDashboardScreen } from './screens/TouristDashboardScreen';
import { NativeWindStyleSheet } from "nativewind";

NativeWindStyleSheet.setOutput({
  default: "native",
});

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="TouristLogin" component={TouristLoginScreen} />
        <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
        <Stack.Screen name="TouristRegistration" component={TouristRegistrationScreen} />
        <Stack.Screen name="TouristDashboard" component={TouristDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
