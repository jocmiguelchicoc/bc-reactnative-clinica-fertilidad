// src/storage/mmkv.ts
// Instancia global de MMKV para toda la app FertiVida Colombia.
// Importa `storage` desde aquí en cualquier hook o pantalla.

import { createMMKV, type MMKV } from 'react-native-mmkv';

export const storage: MMKV = createMMKV({ id: 'fertivida-storage' });
