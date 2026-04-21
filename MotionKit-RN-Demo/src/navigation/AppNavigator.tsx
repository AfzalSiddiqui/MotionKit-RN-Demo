import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Colors} from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import FadeScreen from '../screens/FadeScreen';
import ScaleScreen from '../screens/ScaleScreen';
import RotationScreen from '../screens/RotationScreen';
import SlideScreen from '../screens/SlideScreen';
import FlipScreen from '../screens/FlipScreen';
import MotionScreen from '../screens/MotionScreen';
import ColorScreen from '../screens/ColorScreen';
import AdvancedScreen from '../screens/AdvancedScreen';

const Stack = createNativeStackNavigator();

const DarkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.text,
    border: Colors.border,
    primary: Colors.primary,
  },
};

const screenOptions = {
  headerStyle: {
    backgroundColor: Colors.surface,
  },
  headerTintColor: Colors.text,
  headerTitleStyle: {
    fontWeight: '600' as const,
    fontSize: 17,
  },
  headerShadowVisible: false,
  contentStyle: {
    backgroundColor: Colors.background,
  },
};

const AppNavigator = () => {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Stack.Navigator screenOptions={screenOptions}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="FadeScreen"
          component={FadeScreen}
          options={{title: 'Fade Animations'}}
        />
        <Stack.Screen
          name="ScaleScreen"
          component={ScaleScreen}
          options={{title: 'Scale Animations'}}
        />
        <Stack.Screen
          name="RotationScreen"
          component={RotationScreen}
          options={{title: 'Rotation Animations'}}
        />
        <Stack.Screen
          name="SlideScreen"
          component={SlideScreen}
          options={{title: 'Slide Animations'}}
        />
        <Stack.Screen
          name="FlipScreen"
          component={FlipScreen}
          options={{title: 'Flip Animations'}}
        />
        <Stack.Screen
          name="MotionScreen"
          component={MotionScreen}
          options={{title: 'Motion & Impact'}}
        />
        <Stack.Screen
          name="ColorScreen"
          component={ColorScreen}
          options={{title: 'Color Animations'}}
        />
        <Stack.Screen
          name="AdvancedScreen"
          component={AdvancedScreen}
          options={{title: 'Advanced Animations'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
