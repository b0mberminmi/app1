// Importaciones necesarias para el componente
import { useAuth } from "@/components/context/auth-context"; // Hook personalizado para autenticación
import { useRouter } from "expo-router"; // Hook de navegación de Expo
import { useState } from "react"; // Hook para manejo de estado
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native"; // Componentes RN

/**
 * LoginScreen - Pantalla de inicio de sesión
 * Maneja la autenticación del usuario y la validación del formulario
 */
export default function LoginScreen() {
    // Estados para manejar el formulario
    const [username, setUsername] = useState('');          // Estado para el email
    const [password, setPassword] = useState('');          // Estado para la contraseña
    const [emailError, setEmailError] = useState('');      // Estado para errores de validación de email
    
    // Hooks necesarios
    const router = useRouter();                           // Para navegación
    const { login, isValidEmail } = useAuth();           // Funciones de autenticación

    /**
     * Maneja los cambios en el campo de email
     * Valida el formato del email en tiempo real
     */
    const handleUsernameChange = (text: string) => {
        setUsername(text);
        if (text.length > 0 && !isValidEmail(text)) {
            setEmailError('Por favor ingrese un email válido');
        } else {
            setEmailError('');
        }
    };

    /**
     * Maneja los cambios en el campo de contraseña
     */
    const handlePasswordChange = (text: string) => {
        setPassword(text);
    };

    /**
     * Maneja el intento de inicio de sesión
     * Valida el email y usa el contexto de autenticación para el login
     */
    const handleLogin = () => {
        // Validación inicial del formato del email
        if (!isValidEmail(username)) {
            Alert.alert('Error', 'Por favor ingrese un email válido');
            return;
        }

        // Intenta el login y navega si es exitoso
        if (login(username, password)) {
            router.replace("/(tabs)");
        }
    };

    return (
    <View style={styles.container}>
      {/* Título de la pantalla */}
      <Text style={styles.title}>Inicio de sesión</Text>

      {/* Contenedor del input de email */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput 
          style={[styles.input, emailError ? styles.inputError : null]} 
          placeholder="ejemplo@email.com"
          onChangeText={handleUsernameChange}
          keyboardType="email-address"        // Teclado optimizado para email
          autoCapitalize="none"               // Evita mayúsculas automáticas
          autoComplete="email"                // Ayuda al autocompletado
        />
        {/* Mensaje de error condicional */}
        {emailError ? <Text style={styles.error}>{emailError}</Text> : null}
      </View>

      {/* Contenedor del input de contraseña */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="password"
          secureTextEntry                     // Oculta el texto ingresado
          onChangeText={handlePasswordChange}
        />
      </View>

      {/* Botón de login */}
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>
          Login
        </Text>
      </Pressable>
    </View>
  );
}

/**
 * Estilos para el componente
 * Utiliza StyleSheet.create para mejor rendimiento
 */
const styles = StyleSheet.create({
    container: {
      flex: 1,                    // Toma todo el espacio disponible
      alignItems: 'center',       // Centra elementos horizontalmente
      justifyContent: 'center',   // Centra elementos verticalmente
      padding: 20,                // Espaciado interno
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 20,
    },
    error: {
      color: 'red',              // Color de mensaje de error
      fontSize: 12,
      marginTop: 5,
    },
    inputError: {
      borderColor: 'red',        // Borde rojo para inputs con error
    },
    inputContainer: {
      width: '100%',             // Ocupa todo el ancho disponible
      marginBottom: 15,
    },
    label: {
      fontSize: 16,
      marginBottom: 5,
    },
    input: {
      width: '100%',
      height: 40,
      borderColor: 'gray',
      borderWidth: 1,
      borderRadius: 5,           // Bordes redondeados
      paddingHorizontal: 10,
    },
    button: {
      backgroundColor: '#007AFF', // Color azul iOS
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 5,
      marginTop: 20,
    },
    buttonText: {
      color: 'white',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });
