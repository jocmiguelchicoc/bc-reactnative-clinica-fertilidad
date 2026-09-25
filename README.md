# FertiVida Colombia — Semana 08: Autenticación Completa en React Native

**Programa:** Bootcamp de Desarrollo Móvil con React Native — SENA  
**Aprendiz:** José Miguel Chico Camacho  
**Ficha:** 3228970  
**Dominio Asignado:** Clínica de Fertilidad (FertiVida Colombia)  
**Semana:** 08 — Autenticación Completa (JWT + SecureStore + Zustand + Axios Interceptors)

---

## 1. Descripción del Proyecto

Aplicación móvil clínica desarrollada para **FertiVida Colombia**, centro especializado en medicina reproductiva y fertilidad asistida. Esta entrega corresponde a la **Semana 08**, implementando un flujo completo de autenticación segura para el equipo médico y especialistas, con persistencia protegida mediante hardware nativo (Keystore/Keychain), estado reactivo global con Zustand y renovación desatendida de credenciales expiradas (interceptor Axios 401).

---

## 2. Arquitectura de Autenticación y Seguridad

El sistema sigue los más estrictos estándares de seguridad y las directrices de la rúbrica oficial del Bootcamp:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        FLUJO DE AUTENTICACIÓN                          │
├────────────────────┬────────────────────┬──────────────────────────────┤
│ 1. Formulario RHF  │ 2. Zustand Store   │ 3. Storage Cifrado           │
│    + Zod           │    (useAuthStore)  │    (Expo SecureStore)        │
├────────────────────┼────────────────────┼──────────────────────────────┤
│ • LoginScreen      │ • login()          │ • auth_access_token          │
│ • RegisterScreen   │ • logout()         │ • auth_refresh_token         │
│ • Validaciones     │ • refreshTokens()  │ • Tokens NUNCA en            │
│   estrictas        │ • user metadata en │   AsyncStorage o plano       │
│ • Mensajes claros  │   AsyncStorage     │ • Cifrado nativo de hardware │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

### 2.1. Tokens en SecureStore (Hardware Nativo)
- **Implementación:** `src/services/tokenService.ts`
- **Garantía:** Los tokens (`accessToken` y `refreshToken`) se almacenan de forma **100% aislada en `expo-secure-store`**.
- **Partialize en Zustand:** La configuración de persistencia del store (`src/stores/authStore.ts`) aplica `partialize` para guardar únicamente metadatos no sensibles (`user` e `isAuthenticated`) en AsyncStorage, cumpliendo la prohibición expresa de guardar tokens o contraseñas en almacenamiento sin cifrar.

### 2.2. Manejo Automático de Expiración (Interceptor Axios 401)
- **Implementación:** `src/services/api.ts`
- **Request Interceptor:** Inyecta automáticamente el encabezado `Authorization: Bearer <accessToken>` en cada petición.
- **Response Interceptor:**
  1. Captura cualquier respuesta HTTP `401 Unauthorized`.
  2. Utiliza una bandera de control (`_retry`) para evitar bucles infinitos.
  3. Extrae de forma segura el `refreshToken` desde SecureStore.
  4. Llama al endpoint de renovación (`/auth/refresh`).
  5. Guarda los nuevos tokens en SecureStore y reintenta la petición original con el nuevo token, logrando una experiencia transparente para el especialista.
  6. Si el refresh falla o el token expiró definitivamente, ejecuta `clearTokens()` y devuelve al usuario al login.

### 2.3. Navegación Condicional Reactiva
- **Implementación:** `src/navigation/RootNavigator.tsx`
- **Funcionamiento:** Escucha de manera reactiva el selector `useAuthStore((state) => state.isAuthenticated)`:
  - Si `false` → Renderiza `AuthNavigator` (`LoginScreen`, `RegisterScreen`).
  - Si `true` → Renderiza `AppNavigator` (`HomeScreen`, `ProfileScreen`).
  - La transición se produce de forma atómica y sin renders intermedios no controlados.

---

## 3. Adaptación al Dominio Clínico (FertiVida Colombia)

- **`LoginScreen`:** Formulario institucional de acceso para especialistas con accesos rápidos de prueba para agilizar la evaluación académica (`emilys`/`emilyspass` y `dra_sofia`/`fertivida2026`).
- **`RegisterScreen`:** Formulario médico con validación de coincidencia de contraseña, asignación de especialidad reproductiva y registro médico colegiado.
- **`HomeScreen`:** Catálogo de protocolos clínicos de fertilidad asistida (FIV con ICSI, Inseminación Intrauterina, Vitrificación de Ovocitos, Test PGT-A, Screening Endometrial ERA), con filtros de complejidad y aranceles en COP.
- **`ProfileScreen`:** Credenciales clínicas activas del especialista (Registro Médico `RM-COL-322897`, sede Bogotá, pacientes asignados y estado de cifrado en SecureStore) con botón de cierre de sesión seguro con diálogo de confirmación.

---

## 4. Estructura de Archivos

```
PROYECTOS/week-08/
├── src/
│   ├── components/
│   │   └── FormField.tsx             # Componente de entrada accesible y reutilizable
│   ├── navigation/
│   │   ├── AppNavigator.tsx          # Tab Navigator para usuarios autenticados
│   │   ├── AuthNavigator.tsx         # Stack Navigator para Login y Registro
│   │   ├── RootNavigator.tsx         # Navegación condicional reactiva
│   │   └── types.ts                  # Tipos estrictos de rutas y parámetros
│   ├── schemas/
│   │   └── authSchema.ts             # Schemas Zod para Login y Registro
│   ├── screens/
│   │   ├── HomeScreen.tsx            # Catálogo clínico de tratamientos y protocolos
│   │   ├── LoginScreen.tsx           # Formulario de autenticación institucional
│   │   ├── ProfileScreen.tsx         # Perfil médico, estado de sesión y logout
│   │   └── RegisterScreen.tsx        # Formulario de nuevo especialista
│   ├── services/
│   │   ├── api.ts                    # Axios con auto-inyección Bearer y refresh en 401
│   │   ├── authService.ts            # Consumo de endpoints de auth (DummyJSON + FertiVida)
│   │   └── tokenService.ts           # Wrapper de Expo SecureStore
│   ├── stores/
│   │   └── authStore.ts              # Zustand store con login, logout y refreshTokens
│   ├── theme/
│   │   └── index.ts                  # Tokens de diseño y colores médicos FertiVida
│   └── types/
│       └── index.ts                  # Interfaces globales (AuthTokens, AuthUser, FertilityProtocol)
├── App.tsx                           # QueryClientProvider + RootNavigator
├── app.json                          # Configuración Expo con esquema de FertiVida
├── package.json                      # Dependencias exactas y scripts de ejecución
└── tsconfig.json                     # Configuración estricta de TypeScript
```

---

## 5. Verificación y Calidad de Código

- **Compilación TypeScript:** Verificado con `npx tsc --noEmit` (**0 errores, código de salida 0**).
- **Almacenamiento Seguro:** Acceso y refresco de tokens almacenados exclusivamente en SecureStore cifrado.
- **Sin código duplicado ni dependencias rotas:** Consistente con las semanas anteriores.

---

## 6. Instrucciones de Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Verificar tipado de TypeScript:**
   ```bash
   npx tsc --noEmit
   ```

3. **Iniciar el proyecto en Expo:**
   ```bash
   npx expo start
   ```

4. **Credenciales de prueba sugeridas:**
   - **Oficial DummyJSON:** Usuario: `emilys` / Contraseña: `emilyspass`
   - **Especialista FertiVida:** Usuario: `dra_sofia` / Contraseña: `fertivida2026`
