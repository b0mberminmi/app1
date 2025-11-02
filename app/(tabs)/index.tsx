// Importaciones necesarias para el componente
import { Text } from '@react-navigation/elements'; // Componente Text de React Navigation
import { useRouter } from 'expo-router'; // Hook de navegación
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native'; // Componentes base de React Native
import { useAuth } from '../../components/context/auth-context'; // Hook personalizado de autenticación

/**
 * HomeScreen - Pantalla principal de la aplicación
 * Muestra la información del usuario y permite cerrar sesión
 */
export default function HomeScreen() {
  // Obtener información del usuario y función de logout del contexto de autenticación
  const {user, logout} = useAuth();
  const router = useRouter();  // Hook para manejo de navegación

  /**
   * Maneja el cierre de sesión
   * Ejecuta logout del contexto y redirecciona al login
   */
  const handleLogout = () => {
    logout();                  // Limpia la información del usuario
    router.replace("/login");  // Navega a la pantalla de login
  };


  return (
    <View style={styles.container}>
      {/* Título de la aplicación */}
      <Text style={styles.headerText}>Mi APP</Text>

      {/* Mensaje de bienvenida personalizado con el nombre del usuario */}
      <Text style={styles.subText}>¡Bienvenido {user?.name}!</Text>

      {/* Botón de cierre de sesión */}
      <Pressable onPress={handleLogout} style={styles.button}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

/**
 * Estilos para el componente HomeScreen
 * Utiliza StyleSheet.create para optimizar el rendimiento
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,                  // Usa todo el espacio disponible
    padding: 16,              // Espaciado interno
    alignItems: 'center',     // Centra elementos horizontalmente
    justifyContent: 'center', // Centra elementos verticalmente
  },
  titleContainer: {
    flexDirection: 'row',     // Elementos en fila horizontal
    alignItems: 'center',     // Alineación vertical centrada
    gap: 8,                  // Espacio entre elementos
  },
  stepContainer: {
    gap: 8,                  // Espacio entre elementos
    marginBottom: 8,         // Margen inferior
  },
  reactLogo: {
    height: 178,             // Altura fija del logo
    width: 290,              // Ancho fijo del logo
    bottom: 0,               // Posicionado en la parte inferior
    left: 0,                // Posicionado a la izquierda
    position: 'absolute',    // Posicionamiento absoluto
  },
  headerText: {
    fontSize: 24,            // Tamaño de fuente grande para el título
    fontWeight: 'bold',      // Texto en negrita
  },
  subText: {
    fontSize: 18,            // Tamaño de fuente para subtítulo
    marginTop: 8,           // Espacio superior
  },
  button: {
    marginTop: 20,           // Espacio superior
    paddingVertical: 10,     // Relleno vertical
    paddingHorizontal: 20,   // Relleno horizontal
    backgroundColor: '#007AFF', // Color azul iOS
    borderRadius: 5,         // Bordes redondeados
  },
  buttonText: {
    color: '#FFFFFF',        // Texto blanco
    fontSize: 16,            // Tamaño de fuente
    fontWeight: 'bold',      // Texto en negrita
  },
});
