# 🏥 FertiVida - Catálogo y Navegación de Tratamientos de Fertilidad

> **Bootcamp SENA:** React Native (`bc-reactnative`)  
> **Semana 03:** React Navigation 7  
> **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
> **Ficha:** 3228970  
> **Dominio Asignado:** CLÍNICA DE FERTILIDAD  

---

## 📌 Descripción del Proyecto

Aplicación móvil desarrollada en **React Native con Expo y TypeScript**, adaptada al dominio de **Clínica de Fertilidad (FertiVida Colombia)**. En la Semana 03, el sistema implementa una arquitectura de navegación profesional con **React Navigation 7**: un `Tab Navigator` con dos pestañas y un `Stack Navigator` anidado para recorrer el catálogo de tratamientos desde la lista hasta el detalle completo.

---

## 🎯 Objetivo de la Semana 03

Construir una aplicación móvil multi-pantalla con **navegación completa** usando React Navigation 7: `Tab Navigator` como raíz, `Stack Navigator` anidado dentro de la pestaña principal para navegar de la lista al detalle, y tipado estricto de parámetros de navegación con TypeScript.

---

## ⚡ Funcionalidades Implementadas

1. **Tab Navigator**: Dos pestañas con íconos de Ionicons — `Tratamientos` (🩺) y `Guardados` (♥).
2. **Stack Navigator Anidado**: Dentro de la pestaña `Tratamientos`, navega de la lista de procedimientos al detalle completo del tratamiento seleccionado.
3. **Paso de Parámetros Tipados**: `navigation.navigate('HomeDetail', { ...item })` con `HomeStackParamList` completamente tipado — cero uso de `any`.
4. **Lectura de Params en Detalle**: `useRoute<DetailScreenRouteProp>()` para acceder a los datos del tratamiento.
5. **Regreso Explícito (`goBack`)**: `DetailScreen` incluye un botón de navegación con `navigation.goBack()` para retornar al catálogo.
6. **Cobertura de Ejercicios Prácticos**:
   - **Ejercicio 01 (Stack Navigation)**: Integrado en el flujo de `HomeScreen` a `DetailScreen` con paso de `id`/datos y `navigation.goBack()`.
   - **Ejercicio 02 (Tab + Stack Anidado)**: Integrado en `RootNavigator` con pestañas estilizadas e íconos Ionicons.
7. **Header Dinámico**: El título del header de detalle se establece dinámicamente desde `route.params.name`.
8. **Tab Bar Estilizada**: Colores activo/inactivo con la paleta institucional FertiVida. Ícono activo sólido, inactivo con `outline`.

---

## 🧭 Arquitectura de Navegación

```
NavigationContainer (App.tsx)
└── RootNavigator (Tab Navigator)
    ├── Tab: Tratamientos
    │   └── HomeStackNavigator (Stack Navigator)
    │       ├── HomeList → HomeScreen.tsx   (FlatList de tratamientos)
    │       └── HomeDetail → DetailScreen.tsx  (Detalle con params tipados)
    └── Tab: Guardados
        └── FavoritesScreen.tsx  (Tratamientos de alta demanda)
```

---

## 🏥 Adaptación al Dominio: Clínica de Fertilidad FertiVida

### Entidades y Pantallas

| Pantalla | Contenido | Entidades |
| :--- | :--- | :--- |
| **HomeScreen** | Catálogo de 10 tratamientos de fertilidad | `treatments`, `doctors` |
| **DetailScreen** | Ficha completa: especialista, tasa de éxito, duración, costo, requisitos, sedes | `treatments`, `doctors` |
| **FavoritesScreen** | 4 tratamientos de mayor demanda en FertiVida Colombia | `treatments` |

### Tratamientos Incluidos
- FIV + ICSI, FIV ROPA
- Inseminación Intrauterina (IAU) e Inseminación Heteróloga
- Vitrificación de Óvulos
- PGT-A / PGT-M (Diagnóstico Genético Preimplantacional)
- Maduración In Vitro (MIV), Eclosión Asistida
- Preservación Médica por Oncología
- TESE-ICSI (extracción testicular + microinyección)

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión |
| :--- | :--- |
| React Native | 0.86.0 |
| Expo SDK | 57.0.4 |
| TypeScript | 6.0.3 (modo estricto) |
| React Navigation | 7.x (native-stack + bottom-tabs) |
| @expo/vector-icons | 15.1.1 (Ionicons) |
| react-native-safe-area-context | 5.7.0 |
| react-native-screens | 4.25.2 |

---

## 📁 Estructura del Proyecto

```
week-03/
├── .gitignore
├── App.tsx                          ← SafeAreaProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── navigation/
    │   ├── RootNavigator.tsx        ← Tab + Stack anidado con Ionicons
    │   └── types.ts                 ← RootTabParamList, HomeStackParamList
    ├── screens/
    │   ├── HomeScreen.tsx           ← FlatList de tratamientos con navigate
    │   ├── DetailScreen.tsx         ← Detalle con useRoute y params tipados
    │   └── FavoritesScreen.tsx      ← Lista de tratamientos de alta demanda
    ├── data/
    │   └── mockData.ts              ← ITEMS (10) + FAVORITES (4)
    ├── types/
    │   └── index.ts                 ← interface Item + TreatmentStatus
    └── theme/
        └── index.ts                 ← COLORS, TYPOGRAPHY, SPACING, RADIUS
```

---

## 🚀 Cómo Ejecutar el Proyecto

1. Clona el repositorio e ingresa a la rama `week-03`:
   ```bash
   git clone https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad.git
   cd bc-reactnative-clinica-fertilidad
   git checkout week-03
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```

4. Escanea el código QR desde la app **Expo Go** en tu dispositivo físico (iOS/Android) o abre el emulador (`i` para iOS, `a` para Android).

---

## 👤 Autor e Información Académica

- **Aprendiz:** JOSE MIGUEL CHICO CAMACHO
- **Ficha SENA:** 3228970
- **Instructor:** Erick Granados
- **Repositorio:** [bc-reactnative-clinica-fertilidad](https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad)
