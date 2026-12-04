export const WppsiManualesMocks = [
  {
    id: 'preescolar-inicial',
    nombre: 'WPPSI-III (2:6 – 3:11)',
    descripcion: 'Explora las habilidades cognitivas durante la primera infancia, evaluando aspectos como el lenguaje, la percepción visual y la resolución de problemas mediante actividades adaptadas a la edad.',
    edades: ["2 años 6 meses", "3 años 11 meses"],
    duracion: '30 a 45 minutos',
    subpruebas: [
      {
        tipo: 'Principales',
        items: ['Vocabulario receptivo', 'Información', 'Diseño con cubos', 'Rompecabezas'],
      },
      {
        tipo: 'Suplementarias',
        items: ['Denominaciones']
      },
    ],
  },
  {
    id: 'preescolar-avanzado',
    nombre: 'WPPSI-III (4:0 – 7:3)',
    descripcion: 'Evalúa habilidades cognitivas como el razonamiento, la comprensión verbal, la formación de conceptos y el procesamiento visual mediante tareas variadas.',
    edades: ["4 años", "7 años 3 meses"],
    duracion: '45 a 60 minutos',
    subpruebas: [
      {
        tipo: 'Principales',
        items: ['Diseño con cubos', 'Información', 'Matrices', 'Vocabulario', 'Conceptos con dibujos', 'Pistas', 'Claves'],
      },
      {
        tipo: 'Suplementarias',
        items: ['Búsqueda de símbolos', 'Comprensión', 'Figuras incompletas', 'Semejanzas', 'Rompecabezas'],
      },
      {
        tipo: 'Opcionales',
        items: ['Vocabulario receptivo', 'Denominaciones'],
      },
    ],
  },
];
