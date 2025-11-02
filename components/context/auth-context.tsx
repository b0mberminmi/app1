/**
 * Contexto de Autenticación para la aplicación
 * Maneja el estado de autenticación, login, logout y validaciones
 */

import { Children, createContext, ReactNode, useContext, useState } from 'react';
import { Alert, Text } from 'react-native';

/**
 * Interfaz que define la estructura de un usuario
 */
interface User {
    id: string;      // ID del usuario (email)
    name: string;    // Nombre del usuario (parte antes del @)
}

/**
 * Props del contexto de autenticación
 * Define los métodos y datos disponibles para los componentes
 */
interface AuthContextProps {
    user: User | null;                                    // Usuario actual o null si no hay sesión
    login: (username: string, password: string) => boolean; // Función de inicio de sesión
    logout: () => void;                                    // Función de cierre de sesión
    isValidEmail: (email: string) => boolean;              // Validador de formato de email
    isValidPassword: (password: string) => boolean;         // Validador de contraseña
}

/**
 * Valida el formato de un email
 * Utiliza una expresión regular para verificar la estructura básica del email
 * @param email - El email a validar
 * @returns boolean - true si el formato es válido
 */
const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // Patrón básico de email
    return emailRegex.test(email);
};

/**
 * Valida si la contraseña es correcta
 * En este caso, la contraseña válida es siempre "1234"
 * @param password - La contraseña a validar
 * @returns boolean - true si la contraseña es "1234"
 */
const isValidPassword = (password: string) => {
    return password === '1234';  // Contraseña fija para demostración
};

/**
 * Objeto que contiene la lógica de validación de credenciales
 * Centraliza las reglas de validación y las expone de manera consistente
 */
const EXPECTED_USER = {
    // Valida la combinación de email y contraseña
    isValid: (username: string, password: string) => {
        return isValidEmail(username) && isValidPassword(password);
    },
    isValidEmail,     // Expone la validación de email
    isValidPassword   // Expone la validación de contraseña
}

/**
 * Contexto de React para la autenticación
 * Inicialmente undefined, se configura a través del Provider
 */
const AuthContext = createContext<AuthContextProps | undefined>(undefined);

/**
 * Proveedor del contexto de autenticación
 * Envuelve la aplicación y proporciona la lógica de autenticación
 * @param children - Componentes hijos que tendrán acceso al contexto
 */
export default function AuthProvider({ children }: { children: React.ReactNode }) {
    // Estado para almacenar la información del usuario autenticado
    const [user, setUser] = useState<User | null>(null);

    /**
     * Maneja el proceso de inicio de sesión
     * @param username - Email del usuario
     * @param password - Contraseña del usuario
     * @returns boolean - true si el login fue exitoso
     */
    const login = (username: string, password: string): boolean => {
        if (EXPECTED_USER.isValid(username, password)) {
            // Extrae el nombre del usuario del email (parte antes del @)
            const name = username.split('@')[0];
            setUser({ id: username, name });
            return true;
        } else {
            Alert.alert('Error', 'Credenciales inválidas');
            return false;
        }
    };

    /**
     * Cierra la sesión del usuario
     * Limpia la información del usuario del estado
     */
    const logout = () => {
        setUser(null);
    };

    // Proporciona el contexto a los componentes hijos
    // Detectamos si alguno de los children es un string/number no envuelto en <Text>
    const childArray = Children.toArray(children) as ReactNode[];
    const mappedChildren = childArray.map((c, i) => {
        if (typeof c === 'string' || typeof c === 'number') {
            // Evita el error "Text strings must be rendered within a <Text> component"
            return <Text key={`child-${i}`}>{String(c)}</Text>;
        }
        return c;
    });

    return (
        <AuthContext.Provider value={{ 
            user,                                   // Estado del usuario actual
            login,                                  // Función de login
            logout,                                 // Función de logout
            isValidEmail: EXPECTED_USER.isValidEmail,     // Validador de email
            isValidPassword: EXPECTED_USER.isValidPassword // Validador de contraseña
        }}>
            {mappedChildren}
        </AuthContext.Provider>
    );
}

/**
 * Hook personalizado para acceder al contexto de autenticación
 * Proporciona acceso tipado y seguro al contexto
 * @throws Error si se usa fuera de un AuthProvider
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}