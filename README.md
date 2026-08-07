# 🏥 FertiVida - Gestión y Búsqueda de Expedientes de Fertilidad

> **Bootcamp SENA:** React Native (`bc-reactnative`)  
> **Semana 02:** Listas, Inputs y Estilos  
> **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
> **Ficha:** 3228970  
> **Dominio Asignado:** CLÍNICA DE FERTILIDAD  

---

## 📌 Descripción del Proyecto

Aplicación móvil desarrollada en **React Native con Expo y TypeScript**, adaptada al dominio de **Clínica de Fertilidad (FertiVida Colombia)**. En esta versión de la Semana 02, el sistema permite explorar y buscar en tiempo real expedientes clínicos, estados de tratamiento, doctores a cargo y etapas de ciclo de reproducción asistida.

La aplicación implementa listas eficientes mediante **`FlatList`**, captura de búsqueda fluida mediante **`TextInput`**, gestión responsiva del teclado móvil con **`KeyboardAvoidingView`**, optimización de rendimiento con **`useMemo`** y **`useCallback`**, y un sistema de temas centralizado con constantes de diseño.

---

## 🎯 Objetivo de la Semana 02

Construir una pantalla móvil que combine `FlatList` con `TextInput` para listar y filtrar dinámicamente elementos del dominio asignado, aplicando un sistema de theming con constantes globales (`COLORS`, `TYPOGRAPHY`, `SPACING`, `RADIUS`, `SIZES`).

---

## ⚡ Funcionalidades Implementadas

1. **Búsqueda en Tiempo Real**: Filtrado de expedientes al escribir en el `TextInput`, buscando por paciente, especialista, tratamiento, entidad (EPS/IPS) o ciudad.
2. **Listado Virtualizado**: Visualización fluida de 12 registros de fertilidad usando `FlatList`.
3. **Control del Teclado**: Ajuste de interfaz con `KeyboardAvoidingView` y descarte del teclado al presionar fuera (`Keyboard.dismiss`).
4. **Estado Vacío Informativo**: `ListEmptyComponent` que muestra la búsqueda fallida y un botón rápido para limpiar el filtro.
5. **Detalles Interactivos**: Feedback táctil en tarjetas (`Pressable`) y visualización de expedientes en modal interactivo (`Alert`).
6. **Diseño Institucional (Theming)**: Paleta de colores e identificadores visuales institucionales para FertiVida Colombia.

---

## 🏥 Adaptación al Dominio: Clínica de Fertilidad FertiVida

### Entidades Representadas
* **`patients`**: Mariana Gómez, Valentina Restrepo, Carolina Botero, Daniela Ospina, Lucía Fernández, Andrea Beltrán, entre otras.
* **`doctors`**: Dr. Alejandro Restrepo (Embriólogo), Dra. Camila Osorio (Ginecología), Dra. Sofía Ramírez (Genética), Dr. Felipe Mendoza (Andrología).
* **`treatments`**: FIV + ICSI, Inseminación Artificial (IAU), Vitrificación de Oocitos, PGT-A / PGT-M, Eclosión Asistida, Maduración In Vitro.
* **`cycles`**: Fases de ciclo (Estimulación Ovárica, Punción Folicular, Transferencia Embryo, Prueba Beta HCG, Completado).

---

## 🛠️ Tecnologías Utilizadas

- **Framework:** React Native (`0.86.0`) con Expo SDK (`53.0.0` / Expo `57.0.4`)
- **Lenguaje:** TypeScript (`6.0.3`) con modo estricto
- **Estado y Optimización:** React Hooks (`useState`, `useMemo`, `useCallback`)
- **Control de Versiones:** Git & GitHub

---

## 📁 Estructura del Proyecto

```
week-02/
├── .gitignore
├── app.json
├── package.json
├── tsconfig.json
├── App.tsx
├── README.md
└── src/
    ├── types/
    │   └── index.ts        # Interfaz Item y CycleStatus
    ├── theme/
    │   └── index.ts        # COLORS, TYPOGRAPHY, SPACING, RADIUS, SIZES
    ├── data/
    │   └── mockData.ts     # 12 expedientes de FertiVida
    ├── components/
    │   └── ItemCard.tsx    # Tarjeta con badges dinámicos
    └── screens/
        └── HomeScreen.tsx  # Pantalla principal FlatList + Búsqueda
```

---

## 🚀 Cómo Ejecutar el Proyecto

1. Clona el repositorio e ingresa a la rama `week-02`:
   ```bash
   git clone https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad.git
   cd bc-reactnative-clinica-fertilidad
   git checkout week-02
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```

4. Escanea el código QR desde la app **Expo Go** en tu dispositivo físico (iOS/Android) o abre el emulador.

---

## 👤 Autor e Información Académica

- **Aprendiz:** JOSE MIGUEL CHICO CAMACHO
- **Ficha SENA:** 3228970
- **Instructor:** Erick Granados
- **Repositorio:** [bc-reactnative-clinica-fertilidad](https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad)
