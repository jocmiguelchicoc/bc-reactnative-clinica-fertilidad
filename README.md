# 🏥 FertiVida - Networking y TanStack Query v5

> **Bootcamp SENA:** React Native (`bc-reactnative`)  
> **Semana 05:** Networking y TanStack Query v5  
> **Aprendiz:** JOSE MIGUEL CHICO CAMACHO  
> **Ficha:** 3228970  
> **Dominio Asignado:** CLÍNICA DE FERTILIDAD  

---

## 📌 Descripción del Proyecto

Aplicación móvil desarrollada en **React Native con Expo, TypeScript, Axios y TanStack Query v5**, adaptada al dominio de **Clínica de Fertilidad (FertiVida Colombia)**. En la Semana 05, la aplicación gestiona la capa de networking consumiendo servicios REST, utilizando `useQuery` para consultas con Pull-to-refresh y caché automático, y `useMutation` para el registro de nuevos tratamientos con invalidación automática de consultas (`invalidateQueries`).

---

## 🎯 Objetivos Técnicos Cumplidos

- ✅ Instancia de Axios (`apiClient`) configurada con `baseURL`, `timeout` y headers.
- ✅ Consumo declarativo con `useQuery` (`useTreatments`) en `HomeScreen`.
- ✅ Envío de datos al servidor con `useMutation` (`useCreateTreatment`) en `CreateScreen`.
- ✅ Invalidación y refresco del caché con `queryClient.invalidateQueries({ queryKey: ['treatments'] })`.
- ✅ Pull-to-refresh nativo en `FlatList` conectando `onRefresh={refetch}` y `refreshing={isFetching}`.
- ✅ Manejo explícito de estados de la red: *Loading* (`ActivityIndicator`), *Error* (UI interactiva con botón Reintentar) y *Empty state*.

---

## 🧭 Arquitectura de Networking (TanStack Query v5)

```
App.tsx (QueryClientProvider)
└── RootNavigator.tsx (NativeStackNavigator)
    ├── HomeScreen.tsx ──> custom hook: useTreatments() [useQuery]
    │                          ├── data: FertilityTreatment[]
    │                          ├── isLoading, isError, isFetching
    │                          └── refetch() (Pull-to-refresh)
    │
    ├── DetailScreen.tsx ─> Ficha técnica del procedimiento
    │
    └── CreateScreen.tsx ─> custom hook: useCreateTreatment() [useMutation]
                               └── mutate() ──> onSuccess ──> invalidateQueries(['treatments'])
```

---

## 🏥 Adaptación al Dominio: FertiVida Colombia & API de Práctica

| Recurso / Endpoint HTTP | Entidad Backend | Entidad Dominio | Métodos HTTP | Custom Hooks |
| :--- | :--- | :--- | :--- | :--- |
| `https://jsonplaceholder.typicode.com/posts?_limit=6` | `JsonPlaceholderPost` | `FertilityTreatment` | `GET` | `useTreatments` |
| `https://jsonplaceholder.typicode.com/posts` | `JsonPlaceholderPost` | `FertilityTreatment` | `POST` | `useCreateTreatment` |

> **Nota de Integración API**: Se utiliza JSONPlaceholder como servicio REST de práctica permitido por el bootcamp. Los datos recibidos mediante peticiones HTTP Axios son transformados dinámicamente al esquema de dominio de la **Clínica de Fertilidad FertiVida Colombia**.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión |
| :--- | :--- |
| React Native | 0.86.0 |
| Expo SDK | 57.0.4 |
| TypeScript | 6.0.3 (modo estricto) |
| TanStack React Query | 5.101.2 |
| Axios | 1.18.1 |
| React Navigation | 7.x (native-stack) |

---

## 🚀 Cómo Ejecutar el Proyecto

1. Ingresa a la carpeta `week-05`:
   ```bash
   cd week-05
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia Expo:
   ```bash
   npx expo start
   ```

---

## 👤 Autor e Información Académica

- **Aprendiz:** JOSE MIGUEL CHICO CAMACHO
- **Ficha SENA:** 3228970
- **Instructor:** Erick Granados
- **Repositorio:** [bc-reactnative-clinica-fertilidad](https://github.com/jocmiguelchicoc/bc-reactnative-clinica-fertilidad)
