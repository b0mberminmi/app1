// Importamos los componentes necesarios de React Native y nuestro contexto de autenticación
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../components/context/auth-context';

/**
 * ProfileScreen - Componente que muestra la información del usuario
 * Utiliza el contexto de autenticación para acceder a los datos del usuario actual
 */
export default function ProfileScreen() {
  // Obtenemos el objeto user del contexto de autenticación
  const {user} = useAuth();

  return (
    // Container principal con flexbox para centrar el contenido
    <View style={styles.container}>
      {/* Título de la pantalla */}
      <Text style={styles.headerText}>Perfil de Usuario</Text>

      {/* Nombre del usuario - user?.name accede de forma segura al nombre */}
      <Text style={styles.subText}>Usuario: {user?.name}</Text>

      {/* Email del usuario - user?.id contiene el email usado en el login */}
      <Text style={{fontSize: 16}}>Email: {user?.id}</Text>
    </View>
  );   
}

// Estilos para el componente usando StyleSheet para mejor rendimiento
const styles = StyleSheet.create({
  container: {
    flex: 1,                  // Toma todo el espacio disponible
    padding: 16,             // Espaciado interno
    alignItems: 'center',    // Centra los elementos horizontalmente
    justifyContent: 'center' // Centra los elementos verticalmente
  },
  subText: {
    fontSize: 18,           // Tamaño de fuente para el nombre de usuario
    marginTop: 8,          // Espacio superior
  },
  headerText: {
    fontSize: 24,          // Tamaño de fuente para el título
    fontWeight: 'bold',    // Negrita para el título
    marginBottom: 20,     // Espacio inferior
  },
});
