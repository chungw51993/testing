import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ReservationProvider } from './src/context/ReservationContext';
import CourtsScreen from './src/screens/CourtsScreen';
import CourtDetailScreen from './src/screens/CourtDetailScreen';
import MyReservationsScreen from './src/screens/MyReservationsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CourtsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CourtsList"
        component={CourtsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CourtDetail"
        component={CourtDetailScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <ReservationProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Courts') {
                iconName = focused ? 'basketball' : 'basketball-outline';
              } else if (route.name === 'Reservations') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#EF6C00',
            tabBarInactiveTintColor: '#9CA3AF',
            tabBarStyle: {
              borderTopColor: '#F3F4F6',
              backgroundColor: '#FFFFFF',
              paddingTop: 4,
            },
            tabBarLabelStyle: {
              fontWeight: '600',
              fontSize: 11,
            },
          })}
        >
          <Tab.Screen name="Courts" component={CourtsStack} />
          <Tab.Screen name="Reservations" component={MyReservationsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </ReservationProvider>
  );
}
