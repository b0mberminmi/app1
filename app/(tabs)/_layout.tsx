// Importaciones necesarias para la navegación por tabs
import { HapticTab } from '@/components/haptic-tab'; // Componente personalizado con feedback háptico
import { IconSymbol } from '@/components/ui/icon-symbol'; // Componente para íconos multiplataforma
import { Tabs } from 'expo-router'; // Componente de navegación por tabs
import React from 'react';

/**
 * TabLayout - Configuración de la navegación por tabs
 * Define la estructura y apariencia de la barra de navegación inferior
 */
export default function TabLayout() {

  
  return (
    <Tabs
      screenOptions={{
        headerShown: false,         // Oculta la cabecera por defecto
        tabBarButton: HapticTab,    // Usa el componente personalizado con feedback háptico
      }}>
      {/* Tab de Inicio */}
      <Tabs.Screen
        name="index"               // Ruta: /(tabs)/index
        options={{
          title: 'Home',          // Título visible en la tab
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      {/* Tab de Perfil */}
      <Tabs.Screen
        name="profile"           // Ruta: /(tabs)/profile
        options={{
          title: 'Profile',      // Título visible en la tab
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
