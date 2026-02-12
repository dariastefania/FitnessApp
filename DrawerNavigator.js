import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from './HomeScreen';
import HistoryScreen from './HistoryScreen';
import StepCounter from './StepCounter';
import TimerScreen from './TimerScreen';
import BMICalculator from './BMICalculator';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: 'rgb(238,80,166)' },
        headerTintColor: 'white',
        drawerActiveTintColor: 'rgb(238,80,166)',
      }}>

      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Workout History" component={HistoryScreen} />
      <Drawer.Screen name="Step Counter" component={StepCounter} />
      <Drawer.Screen name="Timer" component={TimerScreen} />
      <Drawer.Screen name="BMI Calculator" component={BMICalculator} />
    </Drawer.Navigator>
  );
}
