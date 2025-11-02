# Enlace con video mostrando el funcionamiento de la app

Link a YouTube: https://youtube.com/shorts/Ti8y53_Rkrk?feature=share

# App de Autenticación con React Native y Expo 🔐

Aplicación móvil desarrollada con React Native y Expo que implementa un sistema de autenticación básico con navegación por tabs. Esta documentación explica la estructura, cómo ejecutar el proyecto y cómo funciona la autenticación.

## 🚀 Características

- Inicio de sesión mediante email y contraseña
- Validación en tiempo real del formato de email en el formulario
- Navegación por pestañas (Tabs) con feedback háptico
- Context API para gestionar el estado de autenticación
- Iconos multiplataforma: SF Symbols en iOS y Material Icons en Android/web

## 🛠️ Tecnologías

- React Native + Expo
- Expo Router (file-based routing)
- TypeScript
- React Context API
- expo-symbols / @expo/vector-icons

## 📁 Estructura principal

Rama reducida de los archivos más relevantes:

```
app/
├── _layout.tsx            # Root layout: provee AuthProvider y Stack
├── login.tsx              # Pantalla de login
├── (tabs)/                # Rutas anidadas en tabs
│   ├── _layout.tsx        # Layout de tabs (tabBar, iconos)
│   ├── index.tsx          # Home (pantalla principal)
│   └── profile.tsx        # Perfil de usuario
components/
├── context/
│   └── auth-context.tsx   # Contexto de autenticación (login/logout/validaciones)
└── ui/
    └── icon-symbol.tsx    # Mapeo de SF Symbols a MaterialIcons (fallback)
```

## 🔧 Instalación y ejecución

1. Instala dependencias

```powershell
npm install
```

2. Inicia la aplicación (abrirá el panel de Expo)

```powershell
npx expo start
```

Abre la app en un emulador o dispositivo con Expo Go / development build según prefieras.

## 🔑 Reglas de autenticación (demo)

Esta app usa reglas de ejemplo para facilitar pruebas locales:

- Email: debe tener formato válido (ej. usuario@dominio.com)
- Contraseña: la contraseña válida por defecto es `1234`

Estas reglas están implementadas en `components/context/auth-context.tsx`.

## 🧭 Uso del contexto de autenticación

El contexto expone las funciones y valores principales para integrar autenticación en los componentes:

- `user`: información del usuario activo (o `null` si no hay sesión)
- `login(username, password)`: intenta iniciar sesión; retorna `true` si tuvo éxito
- `logout()`: cierra la sesión
- `isValidEmail(email)`: valida el formato delemail
- `isValidPassword(password)`: valida la contraseña según la regla usada

Ejemplo de uso en un componente:

```tsx
import { useAuth } from '@/components/context/auth-context';

// En tu componente
const { user, login, logout, isValidEmail } = useAuth();

// Login
const handleLogin = (email, password) => {
  if (login(email, password)) {
    // Login exitoso
  }
};

// Logout
const handleLogout = () => {
  logout();
};
```

## 📱 Comportamiento de la UI

- El formulario de login valida en tiempo real el email y muestra un mensaje si el formato es inválido.
- Si las credenciales son correctas (email con formato válido + contraseña `1234`), el contexto establece el usuario y el componente de login navega a `/(tabs)`.
- El botón de logout llama a `logout()` y redirige a la pantalla de login.

## 🖼️ Iconos multiplataforma

En iOS la app usa SF Symbols directamente. En Android/web se usa `@expo/vector-icons` (MaterialIcons) como fallback. Si un SF Symbol no tiene mapeo en `MAPPING` dentro de `components/ui/icon-symbol.tsx`, el icono puede aparecer vacío.

Para añadir/ajustar un icono que no se ve:

1. Abrir `components/ui/icon-symbol.tsx` y añadir la entrada correspondiente en `MAPPING`, por ejemplo:

```ts
'person.fill': 'person',
```

2. Usar `IconSymbol` con el nombre SF Symbol en los tabs o componentes.

## 📝 Notas y recomendaciones

- Este proyecto es de ejemplo para propósitos educativos; no usar las reglas de contraseña fijas (`1234`) en producción.
- Para producción, reemplaza la lógica de autenticación por llamadas a un backend seguro y maneja tokens/sesiones.
- Puedes extender el `AuthContext` para persistir la sesión (AsyncStorage) o integrar OAuth.


