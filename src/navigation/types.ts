import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

// Stack de autenticación (sin sesión)
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// Stack de pacientes (dentro del tab "Pacientes")
export type PatientsStackParamList = {
  Home: undefined;
  Detail: { patientId: string };
};

// Tabs de la app (con sesión)
export type AppTabParamList = {
  Patients: NavigatorScreenParams<PatientsStackParamList>;
  Profile: undefined;
};

// Screen props helpers
export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;
export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<PatientsStackParamList, 'Home'>,
  BottomTabScreenProps<AppTabParamList>
>;
export type DetailScreenProps = NativeStackScreenProps<PatientsStackParamList, 'Detail'>;
export type ProfileScreenProps = BottomTabScreenProps<AppTabParamList, 'Profile'>;
