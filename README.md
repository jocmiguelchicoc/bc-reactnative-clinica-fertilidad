# FertiVida Colombia — Semana 07: Persistencia Local en React Native

**Programa:** Bootcamp de Desarrollo Móvil con React Native — SENA  
**Aprendiz:** José Miguel Chico Camacho  
**Ficha:** 3228970  
**Dominio Asignado:** Clínica de Fertilidad (FertiVida Colombia)  
**Semana:** 07 — Persistencia Local (MMKV + AsyncStorage + Expo SecureStore)

---

## 1. Descripción del Proyecto

Aplicación móvil clínica desarrollada para **FertiVida Colombia**, centro especializado en medicina reproductiva y fertilidad asistida. Esta entrega corresponde a la **Semana 07**, cuyo propósito técnico central es la integración de arquitecturas de almacenamiento local optimizadas según el perfil de datos: velocidad sincrónica en memoria, almacenamiento masivo asíncrono para caché offline, y almacenamiento seguro mediante cifrado de hardware nativo (Keystore/Keychain).

---

## 2. Arquitectura de Almacenamiento Local

La solución implementa la triada recomendada para producción móvil, asignando cada necesidad a la tecnología idónea:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ARQUITECTURA DE STORAGE                         │
├────────────────────┬────────────────────┬──────────────────────────────┤
│ react-native-mmkv  │ AsyncStorage       │ expo-secure-store            │
├────────────────────┼────────────────────┼──────────────────────────────┤
│ • Preferencias UI  │ • Caché offline de │ • Token institucional        │
│ • Ordenamiento     │   catálogo médico  │   especialista FertiVida     │
│ • Modo compacto    │ • Persistencia     │ • Cifrado Keystore/Keychain  │
│ • Límite por página│   de contingencia  │ • Clave criptográfica segura │
│ • Lectura sincrónica│ • Async/Promise   │ • Async / Cifrado en reposo  │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

### 2.1. MMKV (`react-native-mmkv` v4)
- **Instancia Institucional:** `createMMKV({ id: 'fertivida-storage' })`
- **Ubicación:** `src/storage/mmkv.ts`
- **Hook Encapsulado:** `src/hooks/usePreferences.ts` (`useMMKVString`, `useMMKVBoolean`, `useMMKVNumber`).
- **Propósito:** Almacenamiento de alta velocidad directamente en C++ vía JSI/Nitro Modules, sin pasar por el bridge asíncrono de React Native.
- **Preferencias Persistidas:**
  1. `fertivida_sort_order`: Orden ascendente (`asc`) o descendente (`desc`) por tasa de éxito del tratamiento.
  2. `fertivida_compact_mode`: Visualización compacta en tarjetas optimizadas para rondas clínicas rápidas.
  3. `fertivida_items_per_page`: Cantidad de tratamientos visibles por vista (5, 10, 20).

### 2.2. AsyncStorage (`@react-native-async-storage/async-storage`)
- **Clave de Caché:** `@fertivida_treatments_cache`
- **Ubicación:** `src/hooks/useItems.ts`
- **Estrategia:** *Offline-First / Stale-While-Revalidate* integrado con TanStack Query v5.
- **Funcionamiento:**
  1. La consulta `useItems()` intenta obtener los datos del backend vía Axios.
  2. Al obtener respuesta exitosa (`source: 'network'`), respalda automáticamente la lista serializada en AsyncStorage.
  3. Si la red falla o el dispositivo está fuera de línea, captura la excepción y lee el caché local (`source: 'cache'`), permitiendo al especialista médico continuar operando sin interrupción.
  4. En la interfaz (`HomeScreen.tsx`), si `source === 'cache'`, se proyecta un **Banner de Alerta Offline** notificando al usuario que visualiza datos de contingencia.

### 2.3. Expo SecureStore (`expo-secure-store`)
- **Clave Cifrada:** `fertivida_specialist_token`
- **Ubicación:** `src/screens/SettingsScreen.tsx`
- **Propósito:** Almacenar de forma segura el token criptográfico de firma digital del especialista médico (`FV-SEC-MED-2026-X992`), asegurando que jamás se persista información sensible o credenciales en texto plano en AsyncStorage o MMKV.
- **Seguridad en UI:** La vista oculta el token por defecto (`FV-••••••••2026`) y permite alternar visibilidad con confirmación segura.

---

## 3. Estructura del Código Fuente

```
PROYECTOS/week-07/
├── src/
│   ├── components/
│   │   └── FormField.tsx             # Campo de formulario genérico y tipado con RHF
│   ├── hooks/
│   │   ├── useItems.ts               # Hooks TanStack Query + caché AsyncStorage
│   │   └── usePreferences.ts         # Custom Hook que encapsula MMKV reactivo
│   ├── navigation/
│   │   ├── RootNavigator.tsx         # Navegación Stack (Home, Detail, Create, Settings)
│   │   └── types.ts                  # Tipado estricto de parámetros de navegación
│   ├── schemas/
│   │   └── itemSchema.ts             # Schema Zod para validación de tratamientos
│   ├── screens/
│   │   ├── HomeScreen.tsx            # Lista con banner offline, orden y modo compacto
│   │   ├── DetailScreen.tsx          # Vista técnica detallada del protocolo clínico
│   │   ├── CreateScreen.tsx          # Registro de tratamientos con RHF + Zod
│   │   └── SettingsScreen.tsx        # Configuración de MMKV y gestión de SecureStore
│   ├── services/
│   │   └── api.ts                    # Cliente Axios y catálogo clínico base
│   ├── storage/
│   │   └── mmkv.ts                   # Instancia centralizada de MMKV v4
│   ├── theme/
│   │   └── index.ts                  # Paleta médica, tipografía y espaciados
│   └── types/
│       └── index.ts                  # Interfaces clínicas (FertilityTreatment, ItemsWithSource)
├── App.tsx                           # QueryClientProvider + NavigationContainer
├── app.json                          # Configuración Expo con esquema de colores FertiVida
├── package.json                      # Dependencias exactas y scripts de ejecución
└── tsconfig.json                     # Configuración estricta de TypeScript
```

---

## 4. Verificación y Calidad de Código

El proyecto cumple al 100% las directrices del Bootcamp:
- **TypeScript:** Verificado con `npx tsc --noEmit` (**0 errores**).
- **Cero datos sensibles sin cifrar:** Ningún token o credencial se guarda en AsyncStorage o MMKV.
- **Encapsulación de Storage:** Toda la lógica de MMKV reside en hooks especializados (`usePreferences.ts`) y almacenamiento centralizado.

---

## 5. Instrucciones de Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Verificar tipos de TypeScript:**
   ```bash
   npx tsc --noEmit
   ```

3. **Iniciar servidor de desarrollo:**
   ```bash
   npx expo start
   ```
