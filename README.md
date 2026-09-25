# 🩺 Clínica de Fertilidad: Semana 09, Animaciones Básicas

App para el equipo médico de una clínica de fertilidad. Muestra las **pacientes** con ciclo activo, su **tratamiento** (FIV, ICSI, IIU, Ovodonación, Criopreservación), el **médico** tratante y el avance de su **ciclo**.

Las animaciones sirven para que el equipo lea de un vistazo en qué punto del ciclo va cada paciente y para confirmar cada acción (tocar, registrar, dar de alta).

---

## 🚀 Cómo ejecutar

```bash
pnpm install
pnpm start
```

Login de prueba (dummyjson): `emilys` / `emilyspass` (ya viene precargado en el formulario).

---

## ✨ Animaciones implementadas

| # | Animación | API | Archivo | Uso en el dominio | `useNativeDriver` |
|---|-----------|-----|---------|-------------------|-------------------|
| 1 | Entrada de la ficha | `Animated.parallel` (fade + slide up) | `src/screens/DetailScreen.tsx` | Al abrir la ficha de una paciente, el contenido aparece suavemente | `true` |
| 2 | Feedback táctil | `Animated.spring` sobre `scale` | `src/components/AnimatedCard.tsx` | La card de paciente se comprime al tocarla y rebota al soltar | `true` |
| 3 | Progreso del ciclo | `Animated.timing` + `interpolate` (ancho y color) | `src/components/ProgressBar.tsx` | % del ciclo de tratamiento completado (día actual / duración) | `false` ⚠️ |
| 4 | Entrada en cascada | `Animated.stagger(80, [...])` | `src/screens/HomeScreen.tsx` | Las pacientes aparecen una tras otra al cargar la lista | `true` |
| 5 | Agregar / dar de alta | `LayoutAnimation.configureNext(Presets.easeInEaseOut)` | `src/screens/HomeScreen.tsx` | Al registrar o dar de alta una paciente, el resto de la lista se reacomoda con animación | n/a |
| + | Tap de botón | `Animated.timing` (press in) + `Animated.spring` (press out) | `src/components/AnimatedButton.tsx` | Botones "Registrar paciente" y "Registrar avance (+1 día)" | `true` |

### 1. `DetailScreen`: fade in + slide up
```
opacity:    0 → 1
translateY: 30 → 0
duración:   500ms   (Animated.parallel)
```
La barra de progreso de la ficha empieza con `delay: 250` para que se llene cuando el contenido ya es visible.

### 2. `AnimatedCard`: spring scale
```
onPressIn:  1 → 0.95   (spring rápido, sin rebote)
onPressOut: 0.95 → 1   (spring con friction: 3 → rebote natural)
```

### 3. `ProgressBar`: interpolate width + color
Un solo `Animated.Value` (0 → progreso) se interpola en dos salidas:
```
width:           [0, 1]      → ['0%', '100%']
backgroundColor: [0, .5, 1]  → ['#ef4444', '#facc15', '#22c55e']
```
- **Rojo**: el ciclo recién empieza (estimulación).
- **Amarillo**: mitad del ciclo (punción / cultivo / inseminación).
- **Verde**: fase final (transferencia / espera β-hCG).

La barra se anima al montar **y cada vez que cambia el progreso**. En la ficha, el botón **"Registrar avance (+1 día)"** hace avanzar el ciclo: la barra crece, cambia de color y la etapa actual se actualiza en el timeline.

> ⚠️ `width` y `backgroundColor` no son compatibles con el driver nativo, así que aquí `useNativeDriver: false` es **intencional**. Todas las demás animaciones (`opacity`, `transform`) usan `true`.

### 4. `HomeScreen`: stagger
Cada paciente tiene su propio `Animated.Value` (0 → 1) que controla `opacity` y `translateY` (24 → 0). Al terminar la carga se lanza `Animated.stagger(80, ...)`. Las pacientes que se agregan después empiezan en 1, porque su entrada la anima LayoutAnimation.

### 5. `HomeScreen`: LayoutAnimation
```ts
// fuera del componente
if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

// antes de cambiar el estado
LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
addPatient();      // "＋ Registrar paciente"
removePatient(id); // "✕" → confirmar "Dar de alta"
```

---

## 🗂️ Estructura

```
src/
├── components/
│   ├── AnimatedCard.tsx     ← spring scale feedback
│   ├── AnimatedButton.tsx   ← timing + spring tap
│   ├── ProgressBar.tsx      ← interpolate width + color
│   └── FormField.tsx
├── data/patients.ts         ← pacientes, médicos, tratamientos y helpers de ciclo
├── navigation/
│   ├── RootNavigator.tsx    ← Auth ↔ App según sesión
│   ├── AuthNavigator.tsx
│   ├── AppNavigator.tsx     ← Tabs: Pacientes / Perfil
│   ├── PatientsNavigator.tsx← Stack: Home → Detail
│   └── types.ts
├── screens/
│   ├── HomeScreen.tsx       ← stagger + LayoutAnimation
│   ├── DetailScreen.tsx     ← fade in + slide up
│   ├── LoginScreen.tsx / RegisterScreen.tsx / ProfileScreen.tsx
├── services/                ← api, authService, tokenService
├── stores/
│   ├── authStore.ts
│   └── patientsStore.ts     ← add / remove / advanceCycleDay (Zustand)
├── schemas/authSchema.ts
├── theme/index.ts
└── types/index.ts           ← Patient, Doctor, Treatment, Cycle
```
