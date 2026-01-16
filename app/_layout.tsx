import { Tabs } from 'expo-router';
import 'react-native-reanimated';

import { useEffect } from 'react';
import { initDB } from '../storage/database';

import { Ionicons } from '@expo/vector-icons';

export default function RootLayout() {

  useEffect(() => {
    initDB();
  }, []);

  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#007AFF' }}>
       <Tabs.Screen
        name="index"
        options={{
          title: 'Registrar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Eventos',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
