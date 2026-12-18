// Geografía de la isla, en el orden de las etapas de la manada.
export const zones = [
  { name: 'Bahía del mando', question: '¿Quién orquesta y quién hace cada encargo?', x: 170, y: 396 },
  { name: 'Paso del puente', question: '¿Qué va en paralelo y qué va en fila?', x: 431, y: 178 },
  { name: 'Laguna de los ecos', question: '¿Cuándo no conviene delegar?', x: 747, y: 350 },
  { name: 'Cumbre del hallazgo', question: '¿Qué modelo y esfuerzo le das a cada minion?', x: 1010, y: 156 }
] as const;

// Segundo recorrido de la misma isla, fuera de la numeración de la manada.
export const judgmentStop = {
  id: 'zona-juicio',
  name: 'Mirador del juicio',
  title: 'El día del juicio',
  href: 'parte-4/juicio/',
  x: 505,
  y: 448
} as const;
