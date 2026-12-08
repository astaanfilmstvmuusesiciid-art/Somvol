import React from 'react';
import Library from './Library';
import Player from './Player';
import Home from './Home';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

export const C = {
  bg: '#0a0614',
  card: '#1a1128',
  purple: '#7c3aed',
  pink: '#ff2d6f',
  text: '#ffffff',
  muted: '#9a8fb0',
};

const Tab = createBottomTabNavigator();

const Placeholder = ({ name }) => (
  <View style={s.screen}>
    <Text style={s.title}>SOMYOL <Text style={{ color: C.pink }}>Music</Text></Text>
    <Text style={s.sub}>{name}</Text>
  </View>
);

const Search = () => <Placeholder name="Search" />;
const Profile = () => <Placeholder name="Profile" />;

const icons = {
  Home: ['home', 'home-outline'],
  Search: ['search', 'search-outline'],
  Library: ['musical-notes', 'musical-notes-outline'],
  Profile: ['person', 'person-outline'],
};

const theme = {
  ...DefaultTheme,
  dark: true,
  colors: { ...DefaultTheme.colors, background: C.bg, card: C.bg, text: C.text, border: '#241838' },
};

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <StatusBar barStyle="light-content" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: C.pink,
          tabBarInactiveTintColor: C.muted,
          tabBarStyle: { backgroundColor: C.bg, borderTopColor: '#241838', height: 62, paddingBottom: 8, paddingTop: 6 },
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={icons[route.name][focused ? 0 : 1]} size={size} color={color} />
          ),
        })}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Search" component={Search} />
        <Tab.Screen name="Library" component={Library} />
        <Tab.Screen name="Profile" component={Profile} />
        <Tab.Screen name="Player" component={Player} options={{ tabBarButton: () => null }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' },
  title: { color: C.text, fontSize: 28, fontWeight: 'bold' },
  sub: { color: C.muted, marginTop: 8, fontSize: 16 },
});
