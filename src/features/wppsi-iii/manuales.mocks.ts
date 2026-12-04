export const WppsiManualesMocks = [
  {
    id: 'preescolar-inicial',
    imagen: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D1299198076831006&f=1&nofb=1&ipt=56835b72c67b1b6ada481cfb715d54b748f30e25d3245a61a4ecd4126d715e9e&ipo=images",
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
    imagen: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D1299198076831006&f=1&nofb=1&ipt=56835b72c67b1b6ada481cfb715d54b748f30e25d3245a61a4ecd4126d715e9e&ipo=images",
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
