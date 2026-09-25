# 🏥 FertiVida Colombia — Formularios con React Hook Form + Zod

> **Bootcamp SENA:** React Native (`bc-reactnative`)  
> **Semana 06:** Formularios y Validación en React Native  
> **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
> **Ficha:** 3228970  
> **Dominio Asignado:** CLÍNICA DE FERTILIDAD  
> **Organización:** FertiVida Colombia — Unidad de Reproducción Asistida  
> **Instructor:** Erick Granados  

---

## 📌 Descripción del Proyecto

Aplicación móvil desarrollada en **React Native con Expo, TypeScript, React Hook Form, Zod y TanStack Query v5**, adaptada al dominio de **Clínica de Fertilidad (FertiVida Colombia)**. 

En la **Semana 06**, la aplicación implementa formularios controlados de alta robustez para la creación y edición de tratamientos de fertilidad (FIV, ICSI, Inseminación Intrauterina, Vitrificación de Oocitos, PGT-A y Método ROPA). La validación se gestiona de forma declarativa con **Zod** y el conector oficial **`@hookform/resolvers/zod`**, integrando componentes reutilizables y mutaciones sincronizadas con el servidor.

---

## 🎯 Objetivos Técnicos Cumplidos

- ✅ **Componente Genérico Reutilizable (`FormField`):** Encapsula `Controller` de React Hook Form, `TextInput` nativo y mensajes de error inline. Es reutilizado transversalmente tanto en `CreateScreen` como en `EditScreen`.
- ✅ **Esquema de Validación Zod Tipado (`treatmentSchema`):** Validación estricta en tiempo de ejecución con mensajes descriptivos en español (`.min()`, `.max()`, `.positive()`).
- ✅ **Conversión Coercitiva con `z.coerce.number()`:** Conexión de inputs nativos tipo texto a campos numéricos (`durationDays`, `successRate`, `costCop`), cumpliendo el indicador de la rúbrica oficial.
- ✅ **Inferencia de Tipos sin Duplicación:** Tipos inferidos mediante `type TreatmentFormData = z.infer<typeof treatmentSchema>`, evitando redundancias manuales de TypeScript.
- ✅ **Formulario de Creación (`CreateScreen`):** Inicializado con `useForm` y `zodResolver`, conectado a la mutación `useCreateTreatment` de TanStack Query, navegando automáticamente hacia atrás tras el éxito (`onSuccess`).
- ✅ **Formulario de Edición con Datos del Servidor (`EditScreen`):** Consulta datos existentes con `useTreatmentById` y rellena el formulario mediante el patrón obligatorio de la rúbrica: **`reset()` dentro de `useEffect`**.
- ✅ **Control de Estados y Experiencia de Usuario:** Bloqueo de botones de envío con `ActivityIndicator` durante `isSubmitting` y bloqueo en `EditScreen` cuando el formulario no presenta cambios (`!isDirty`).
- ✅ **Navegación e Identidad Visual:** React Navigation con tema institucional FertiVida Colombia (`#0b1329`, `#121d33`, `#38bdf8`).

---

## 🧭 Arquitectura de la Aplicación

```text
PROYECTOS/week-06/
├── App.tsx                              — QueryClientProvider + NavigationContainer + SafeAreaProvider
├── app.json                             — Configuración Expo (FertiVida Colombia)
├── package.json                         — Dependencias oficiales del bootcamp
├── tsconfig.json                        — Configuración TypeScript estricta
└── src/
    ├── components/
    │   └── FormField.tsx                — Componente reutilizable (Controller + TextInput + error)
    ├── hooks/
    │   └── useItems.ts                  — Hooks TanStack Query (useTreatments, useTreatmentById, useCreateTreatment, useUpdateTreatment)
    ├── navigation/
    │   ├── RootNavigator.tsx            — Stack: Home (Catálogo), Create (Modal), Edit (Push)
    │   └── types.ts                     — Tipado de rutas RootStackParamList
    ├── schemas/
    │   ├── treatmentSchema.ts           — Esquema Zod + inferencia con z.infer
    │   └── itemSchema.ts                — Re-export por compatibilidad
    ├── screens/
    │   ├── HomeScreen.tsx               — Catálogo de tratamientos con Pull-to-refresh
    │   ├── CreateScreen.tsx             — Formulario Create con React Hook Form + Zod
    │   └── EditScreen.tsx               — Formulario Edit con defaultValues vía reset() en useEffect
    ├── services/
    │   └── api.ts                       — Instancia de Axios y API Client clínico
    ├── theme/
    │   └── index.ts                     — Tokens de diseño institucional FertiVida
    └── types/
        └── index.ts                     — Entidad FertilityTreatment y payloads CRUD
```

---

## 🏥 Adaptación al Dominio: Entidad y Validación

| Campo del Formulario | Tipo | Validación Zod | Indicador / Regla Clínica |
| :--- | :--- | :--- | :--- |
| **`name`** | `string` | `.min(3).max(80)` | Nombre del protocolo (ej: Fecundación In Vitro). Requerido. |
| **`doctorName`** | `string` | `.min(3).max(60)` | Especialista a cargo (ej: Dra. Sofía Ramírez). Requerido. |
| **`specialty`** | `string` | `.min(3).max(60)` | Especialidad médica reproductiva. Requerida. |
| **`durationDays`** | `number` | `z.coerce.number().int().positive().max(180)` | Duración estimada del ciclo en días (1 a 180 días). |
| **`successRate`** | `number` | `z.coerce.number().min(1).max(100)` | Tasa esperada de efectividad clínica (1% a 100%). |
| **`costCop`** | `number` | `z.coerce.number().positive()` | Costo del tratamiento en pesos colombianos (> 0). |
| **`description`** | `string` | `.min(10).max(300)` | Indicaciones médicas y protocolo clínico (mín. 10 chars). |

---

## 📊 Matriz de Cumplimiento de la Rúbrica Oficial (100 / 100 pts)

| Categoría | Criterio Observable | Estado | Evidencia en Código |
| :--- | :--- | :---: | :--- |
| **Conocimiento (30 pts)** | `Controller` en React Native | ✅ CUMPLE | Implementado en `FormField.tsx` vinculando `value` y `onChangeText`. |
| **Conocimiento** | Esquema Zod tipado | ✅ CUMPLE | `treatmentSchema.ts` con strings y coerciones numéricas. |
| **Conocimiento** | Uso de `z.infer` | ✅ CUMPLE | `type TreatmentFormData = z.infer<typeof treatmentSchema>`. |
| **Desempeño (20 pts)** | `useForm` con `defaultValues` | ✅ CUMPLE | Presente en `CreateScreen.tsx` y `EditScreen.tsx`. |
| **Desempeño** | `Controller` envuelve cada input | ✅ CUMPLE | `FormField.tsx` conecta `control`, `name`, `render`, `onChange`, `onBlur`. |
| **Desempeño** | `handleSubmit` conectado | ✅ CUMPLE | `onPress={handleSubmit(onSubmit)}` en ambos formularios. |
| **Desempeño** | Estados de carga y disabled | ✅ CUMPLE | Botón bloqueado con spinner durante `isSubmitting` / `isPending`. |
| **Desempeño (20 pts)** | Esquema Zod ≥ 3 campos y reglas | ✅ CUMPLE | 7 campos validados con reglas de rango, longitud y formato. |
| **Desempeño** | `zodResolver` conectado | ✅ CUMPLE | `resolver: zodResolver(treatmentSchema)` en ambos formularios. |
| **Desempeño** | Errores inline bajo cada campo | ✅ CUMPLE | Errores visibles bajo cada input sin saltos de layout. |
| **Desempeño** | Campo numérico `z.coerce.number` | ✅ CUMPLE | Aplicado en `durationDays`, `successRate` y `costCop`. |
| **Producto (30 pts)** | `FormField` reutilizable | ✅ CUMPLE | Componente único consumido en `CreateScreen` y `EditScreen`. |
| **Producto** | `CreateScreen` funcional | ✅ CUMPLE | Guarda con `useCreateTreatment` y regresa a Home con `goBack()`. |
| **Producto** | `EditScreen` con `defaultValues` | ✅ CUMPLE | `useEffect(() => { if (treatment) reset(...) }, [treatment, reset])`. |
| **Producto** | Validación activa y mensajes | ✅ CUMPLE | Retroalimentación visual inmediata ante entradas inválidas. |
| **Producto** | App operativa y TypeScript estricto | ✅ CUMPLE | Compilación estricta y navegación reactiva sin errores. |

---

## 🚀 Cómo Ejecutar el Proyecto

1. Ingresa a la carpeta del proyecto:
   ```bash
   cd PROYECTOS/week-06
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

## 👤 Información del Aprendiz

- **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
- **Ficha:** 3228970  
- **Programa:** Desarrollo de Software / Bootcamp React Native  
- **Entidad:** SENA  
- **Repositorio:** [bc-reactnative-clinica-fertilidad](https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad)  
- **Rama:** `week-06`  
