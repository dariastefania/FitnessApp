import React from 'react'; 
import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { NavigationContainer } from '@react-navigation/native'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 

import DrawerNavigator from './screens/DrawerNavigator';
import WorkoutScreen from './screens/WorkoutScreen';
import { HistoryProvider } from './context/HistoryContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <HistoryProvider> 
      <NavigationContainer>
        <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: 'rgb(238,80,166)' },
           headerTintColor: 'white',
          }}>
            
          <Stack.Screen
            name="Home"
            component={DrawerNavigator}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Workout Detail"
            component={WorkoutScreen}
            options={{ title: 'Workout Detail' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </HistoryProvider>
  );
}
