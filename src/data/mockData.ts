import type { Item } from '../types';

// ============================================
// MOCK DATA — Semana 03
// Catálogo de Tratamientos de Fertilidad — FertiVida Colombia
// ============================================

export const ITEMS: Item[] = [
  {
    id: 'TRT-FV-001',
    name: 'Fecundación In Vitro (FIV + ICSI)',
    description:
      'Procedimiento de reproducción asistida de alta complejidad. Los óvulos son extraídos, fertilizados en laboratorio con microinyección espermática (ICSI) y los embriones resultantes son transferidos al útero.',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    successRate: '72%',
    durationDays: 28,
    costCop: '$12.500.000 – $18.000.000 COP',
    requirements:
      'Reserva ovárica adecuada (AMH > 1.0), muestra de semen del cónyuge o donante, evaluación endometrial previa.',
    branches: 'Bogotá Chicó · Medellín Poblado · Cali Ciudad Jardín',
    status: 'avanzado',
  },
  {
    id: 'TRT-FV-002',
    name: 'Inseminación Artificial Intrauterina (IAU)',
    description:
      'Técnica de baja complejidad. Espermatozoides capacitados son depositados directamente en la cavidad uterina durante el período fértil, aumentando la probabilidad de fecundación natural.',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    successRate: '32%',
    durationDays: 14,
    costCop: '$1.800.000 – $3.200.000 COP',
    requirements:
      'Trompas de Falopio permeables, conteo espermático mínimo de 5 millones de espermatozoides móviles post-capacitación.',
    branches: 'Bogotá Chicó · Barranquilla Prado · Bucaramanga Cañaveral',
    status: 'disponible',
  },
  {
    id: 'TRT-FV-003',
    name: 'Criopreservación de Óvulos (Vitrificación)',
    description:
      'Técnica de preservación de fertilidad. Los oocitos son vitrificados a temperaturas criogénicas (-196 °C) para preservar su viabilidad durante años, garantizando opciones reproductivas futuras.',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    successRate: '95% de viabilidad post-descongelación',
    durationDays: 15,
    costCop: '$7.000.000 – $9.500.000 COP',
    requirements:
      'Edad ideal menor de 35 años. Indicada para pacientes oncológicas, portadoras de mutaciones BRCA1/2 o por razones personales.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'especializado',
  },
  {
    id: 'TRT-FV-004',
    name: 'Test Genético Preimplantacional (PGT-A)',
    description:
      'Diagnóstico genético de embriones antes de la transferencia al útero. Permite seleccionar embriones euploides (cromosómicamente normales), reduciendo la probabilidad de aborto espontáneo.',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    successRate: '99% de precisión diagnóstica',
    durationDays: 35,
    costCop: '$16.000.000 – $22.000.000 COP',
    requirements:
      'Realizado en conjunto con FIV. Indicado para pacientes con fallas repetidas de implantación, abortos de repetición o edad materna avanzada (> 38 años).',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'avanzado',
  },
  {
    id: 'TRT-FV-005',
    name: 'FIV con Método ROPA',
    description:
      'Tratamiento de Recepción de Óvulos de la Pareja (ROPA). Una de las integrantes de la pareja femenina dona sus óvulos; los embriones resultantes son gestados por la otra. Ambas participan activamente en el proceso.',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    successRate: '75%',
    durationDays: 30,
    costCop: '$14.000.000 – $20.000.000 COP',
    requirements:
      'Indicado exclusivamente para parejas del mismo sexo femenino. Ambas deben realizar evaluación médica completa antes del inicio.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'avanzado',
  },
  {
    id: 'TRT-FV-006',
    name: 'Inseminación Heteróloga con Donante',
    description:
      'Inseminación intrauterina utilizando semen de donante anónimo certificado por el Banco de Gametos de FertiVida, bajo estrictos criterios de compatibilidad genética e inmunológica.',
    doctorName: 'Dra. Camila Osorio',
    specialty: 'Gineco-Obstetra Reproductiva',
    successRate: '38%',
    durationDays: 14,
    costCop: '$2.500.000 – $4.000.000 COP',
    requirements:
      'Factor masculino severo o azoospermia. Compatible con mujeres solteras o parejas que requieran donación de semen.',
    branches: 'Bogotá Chicó · Cali Ciudad Jardín · Barranquilla Prado',
    status: 'disponible',
  },
  {
    id: 'TRT-FV-007',
    name: 'Maduración In Vitro de Oocitos (MIV)',
    description:
      'Alternativa a la estimulación ovárica convencional. Los óvulos inmaduros son extraídos del ovario y madurados en laboratorio, reduciendo el riesgo de síndrome de hiperestimulación ovárica.',
    doctorName: 'Dr. Felipe Mendoza',
    specialty: 'Andrólogo y Médico Reproductivo',
    successRate: '60%',
    durationDays: 20,
    costCop: '$9.500.000 – $13.000.000 COP',
    requirements:
      'Indicado para pacientes con ovario poliquístico (SOP) o alto riesgo de hiperestimulación ovárica (OHSS).',
    branches: 'Bogotá Chicó · Medellín Poblado · Barranquilla Prado',
    status: 'especializado',
  },
  {
    id: 'TRT-FV-008',
    name: 'Eclosión Asistida (Assisted Hatching)',
    description:
      'Técnica de micromanipulación embrionaria complementaria a la FIV. Mediante láser se crea una apertura en la zona pelúcida del embrión para facilitar su implantación en el endometrio.',
    doctorName: 'Dr. Alejandro Restrepo',
    specialty: 'Embriólogo Reproductivo',
    successRate: '68%',
    durationDays: 5,
    costCop: '$2.000.000 – $3.500.000 COP',
    requirements:
      'Realizado como complemento de FIV. Indicado para embriones con zona pelúcida gruesa o en pacientes con fallas previas de implantación.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'especializado',
  },
  {
    id: 'TRT-FV-009',
    name: 'Preservación Médica por Oncología',
    description:
      'Programa de urgencia para pacientes diagnosticadas con cáncer. Se realiza criopreservación de óvulos o tejido ovárico antes de iniciar quimioterapia o radioterapia, protegiendo la fertilidad futura.',
    doctorName: 'Dra. Sofía Ramírez',
    specialty: 'Genetista Reproductiva',
    successRate: '98% de viabilidad del tejido',
    durationDays: 10,
    costCop: '$8.000.000 – $12.000.000 COP',
    requirements:
      'Diagnóstico oncológico confirmado. Requiere comunicación directa entre el oncólogo tratante y el equipo de FertiVida para definir tiempo disponible.',
    branches: 'Bogotá Chicó · Medellín Poblado · Cali Ciudad Jardín',
    status: 'avanzado',
  },
  {
    id: 'TRT-FV-010',
    name: 'Microinyección Espermática Testicular (TESE-ICSI)',
    description:
      'Combinación de extracción quirúrgica de espermatozoides directamente del tejido testicular (TESE) con microinyección (ICSI). Indicado para azoospermia obstructiva o no obstructiva.',
    doctorName: 'Dr. Felipe Mendoza',
    specialty: 'Andrólogo y Médico Reproductivo',
    successRate: '65%',
    durationDays: 30,
    costCop: '$15.000.000 – $19.000.000 COP',
    requirements:
      'Diagnóstico de azoospermia (ausencia total de espermatozoides en semen). Requiere biopsia testicular previa y evaluación hormonal completa.',
    branches: 'Bogotá Chicó · Medellín Poblado',
    status: 'avanzado',
  },
];

// ============================================
// FAVORITOS — Tratamientos de alta demanda
// ============================================
export const FAVORITES: Item[] = [
  ITEMS[0], // FIV + ICSI
  ITEMS[1], // Inseminación Intrauterina
  ITEMS[2], // Vitrificación de Óvulos
  ITEMS[3], // PGT-A
];
