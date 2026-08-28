# 🏥 FertiVida - Estado Global de Tratamientos con Zustand

> **Bootcamp SENA:** React Native (`bc-reactnative`)  
> **Semana 04:** Estado Global con Zustand  
> **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
> **Ficha:** 3228970  
> **Dominio Asignado:** CLÍNICA DE FERTILIDAD  

---

## 📌 Descripción del Proyecto

Aplicación móvil desarrollada en **React Native con Expo, TypeScript y Zustand 5**, adaptada al dominio de **Clínica de Fertilidad (FertiVida Colombia)**. En la Semana 04, la aplicación implementa la gestión del estado global mediante **Zustand** con el middleware `persist` y `@react-native-async-storage/async-storage` para mantener sincronizado el plan de tratamientos agendados entre la pantalla del catálogo, la vista de detalle, el badge en tiempo real del Tab Bar y la pestaña de "Mi Plan".

---

## 🎯 Objetivo de la Semana 04

Gestionar el estado global de la aplicación utilizando **Zustand (v5)** y **TypeScript estricto**:
- Store del dominio (`useTreatmentCartStore`) sin prop drilling.
- Selectores optimizados para evitar re-renders innecesarios.
- Badge dinámico en el Tab Bar alimentado en tiempo real desde el store.
- Persistencia de datos con `persist` middleware y `AsyncStorage`.

---

## ⚡ Funcionalidades Implementadas

1. **Store Zustand del Dominio (`src/stores/treatmentCartStore.ts`)**:
   - Acciones: `addTreatment`, `removeTreatment`, `clearPlan`, `isTreatmentSaved`.
   - Middleware `persist` con `AsyncStorage` para almacenamiento local en el dispositivo.
2. **Badge Dinámico en Tab Bar**:
   - `tabBarBadge` en `RootNavigator.tsx` leyendo directamente del selector `useTreatmentCartStore((state) => state.savedTreatments.length)`.
3. **Catálogo Interactivo (`HomeScreen.tsx`)**:
   - Botón toggle `+ Agendar Tratamiento` / `✓ Agendado en Mi Plan` sincronizado con el store.
4. **Pantalla de Detalle (`DetailScreen.tsx`)**:
   - Permite agendar o cancelar el procedimiento seleccionado modificando el estado global directamente.
5. **Pestaña Mi Plan (`SavedScreen.tsx`)**:
   - Muestra el listado de tratamientos agendados por la paciente, contador dinámico en tiempo real y la opción de limpieza completa con `clearPlan()`.

---

## 🧭 Arquitectura de Estado Global

```
useTreatmentCartStore (Zustand + Persist)
├── state: savedTreatments: FertilityTreatment[]
├── actions: addTreatment(), removeTreatment(), clearPlan()
└── consumers:
    ├── RootNavigator.tsx  ← selector: (state) => state.savedTreatments.length (Badge en Tab Bar)
    ├── HomeScreen.tsx     ← selector: (state) => state.savedTreatments (Botones de catálogo)
    ├── DetailScreen.tsx   ← selector: (state) => state.savedTreatments (Botón principal de detalle)
    └── SavedScreen.tsx    ← selector: (state) => state.savedTreatments (Lista de agendados)
```

---

## 🏥 Adaptación al Dominio: FertiVida Colombia

### Entidades y Pantallas

| Pantalla | Descripción | Entidades Consumidas |
| :--- | :--- | :--- |
| **HomeScreen** | Catálogo de 8 tratamientos de reproducción asistida | `FertilityTreatment` |
| **DetailScreen** | Ficha clínica completa y agendamiento | `FertilityTreatment` |
| **SavedScreen** | Plan de tratamientos agendados de la paciente | `FertilityTreatment` (vía Zustand Store) |

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión |
| :--- | :--- |
| React Native | 0.86.0 |
| Expo SDK | 57.0.4 |
| TypeScript | 6.0.3 (modo estricto) |
| Zustand | 5.0.14 |
| @react-native-async-storage/async-storage | 2.2.0 |
| React Navigation | 7.x (native-stack + bottom-tabs) |
| @expo/vector-icons | 15.1.1 (Ionicons) |

---

## 📁 Estructura del Proyecto

```
week-04/
├── .gitignore
├── App.tsx                          ← SafeAreaProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── stores/
    │   └── treatmentCartStore.ts    ← Store Zustand con persist y AsyncStorage
    ├── navigation/
    │   ├── RootNavigator.tsx        ← Tab + Stack anidado con badge de Zustand
    │   └── types.ts                 ← RootTabParamList, HomeStackParamList
    ├── screens/
    │   ├── HomeScreen.tsx           ← Lista con acciones Zustand
    │   ├── DetailScreen.tsx         ← Detalle con modificación del store
    │   └── SavedScreen.tsx          ← Lectura directa del store global
    ├── data/
    │   └── mockData.ts              ← TREATMENTS (8 procedimientos reales)
    ├── types/
    │   └── index.ts                 ← interface FertilityTreatment
    └── theme/
        └── index.ts                 ← COLORS, TYPOGRAPHY, SPACING, RADIUS
```

---

## 🚀 Cómo Ejecutar el Proyecto

1. Clona el repositorio e ingresa a la rama `week-04`:
   ```bash
   git clone https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad.git
   cd bc-reactnative-clinica-fertilidad
   git checkout week-04
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```

---

## 👤 Autor e Información Académica

- **Aprendiz:** JOSE MIGUEL CHICO CAMACHO
- **Ficha SENA:** 3228970
- **Instructor:** Erick Granados
- **Repositorio:** [bc-reactnative-clinica-fertilidad](https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad)
