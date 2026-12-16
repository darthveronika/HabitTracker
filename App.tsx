import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { HabitProvider } from './context/HabitContext';
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import AddHabitScreen from './screens/AddHabitScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainList" component={HomeScreen} />
      <Stack.Screen
        name="AddHabit"
        component={AddHabitScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <HabitProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: any;
              if (route.name === 'Главная') {
                iconName = focused ? 'list' : 'list-outline';
              } else if (route.name === 'Статистика') {
                iconName = focused ? 'stats-chart' : 'stats-chart-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#3B82F6',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Главная" component={HomeStack} />
          <Tab.Screen name="Статистика" component={StatsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </HabitProvider>
  );
}