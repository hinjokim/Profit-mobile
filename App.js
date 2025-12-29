import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './HomeScreen';
import ScannerScreen from './ScannerScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen 
          name="Scanner" 
          component={ScannerScreen} 
          options={{ presentation: 'modal' }} // Opens as a modal transition
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}