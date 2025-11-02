// Importamos los componentes y providers necesarios
import AuthProvider from '@/components/context/auth-context'; // Proveedor de autenticación
import { Stack } from 'expo-router'; // Navegación Stack de Expo Router
import { StatusBar } from 'expo-status-bar'; // Componente para controlar la barra de estado
import 'react-native-reanimated'; // Librería para animaciones

/**
 * Configuración de enrutamiento
 * anchor: Define la ruta base para la navegación anidada
 * En este caso, '(tabs)' es el punto de anclaje principal
 */
export const unstable_settings = {
  anchor: '(tabs)',
};

/**
 * RootLayout - Componente raíz de la aplicación
 * Define la estructura principal de navegación y proveedores globales
 */
export default function RootLayout() {
  return (
    <AuthProvider> {/* Wrapper para el contexto de autenticación */}
      <Stack>
        {/* Pantalla de login - Sin header visible */}
        <Stack.Screen 
          name="login" 
          options={{ headerShown: false }} 
        />

        {/* Grupo de tabs - Sin header visible */}
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false }} 
        />

        {/* Pantalla modal - Con presentación tipo modal */}
        <Stack.Screen 
          name="modal" 
          options={{ 
            presentation: 'modal',  // Estilo de presentación modal
            title: 'Modal'         // Título en el header
          }} 
        />
      </Stack>
      
      {/* Configuración automática de la barra de estado */}
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
