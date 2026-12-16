export type PackLevel = {
  id: string;
  number: number;
  title: string;
  tagline: string;
  dino: "roco" | "vera" | "bruna" | "anky";
  href: string;
};

export const packLevels: PackLevel[] = [
  { id: "manada", number: 1, title: "Orquestador y minions", tagline: "Un agente orquesta; los minions toman encargos chicos y vuelven con un resumen.", dino: "roco", href: "parte-4/nivel-1/" },
  { id: "ruta", number: 2, title: "Ruta de la manada", tagline: "Paralelo o en fila, siempre con evidencia.", dino: "vera", href: "parte-4/nivel-2/" },
  { id: "limites", number: 3, title: "Cuando la manada se pierde", tagline: "Fallas, costos y cuándo no delegar.", dino: "bruna", href: "parte-4/nivel-3/" },
  { id: "modelo-esfuerzo", number: 4, title: "Modelo y esfuerzo por minion", tagline: "Ajustá cada minion al encargo, no al revés.", dino: "anky", href: "parte-4/nivel-4/" }
];

export const packPracticeHref = "parte-4/practica/";

export type PackQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  topic: "roles" | "delegacion" | "coordinacion" | "evidencia";
};

export const packTopics: Record<PackQuestion["topic"], string> = {
  roles: "Tipos de minion",
  delegacion: "Qué delegar",
  coordinacion: "Paralelo o en fila",
  evidencia: "Evidencia y decisión"
};

export const packQuestions: PackQuestion[] = [
  {
    topic: "roles",
    prompt: "Antes de tocar código necesitás saber dónde vive el login y qué archivos lo usan. ¿Qué rol mandás?",
    options: ["Writer", "Explorer, en modo solo lectura", "Reviewer", "Verifier"],
    answer: 1,
    explanation: "El explorer devuelve un mapa con evidencia (archivo y línea) sin modificar nada. Recién con ese mapa conviene planear o escribir."
  },
  {
    topic: "delegacion",
    prompt: "Le pasás una tarea a un minion. ¿Qué sabe de la conversación que tuviste con el orquestador?",
    options: ["Todo: comparten la memoria", "Sólo lo que le escribas en el pedido", "Lo que el modelo recuerde de otras sesiones", "Lo mismo que el orquestador, pero resumido"],
    answer: 1,
    explanation: "Un minion arranca con su propio contexto. El contexto, la memoria y los permisos no se comparten solos: hay que pasar el objetivo, los límites y dónde mirar."
  },
  {
    topic: "coordinacion",
    prompt: "Querés comparar tres librerías de gráficos. Cada análisis no depende de los otros. ¿Cómo lo organizás?",
    options: ["En paralelo, un explorer por librería", "En fila, una después de otra", "Un solo writer que instale las tres", "No se puede delegar"],
    answer: 0,
    explanation: "La investigación independiente se paraleliza bien. Al final, el orquestador junta los tres mapas y compara."
  },
  {
    topic: "coordinacion",
    prompt: "El plan depende de lo que encuentre el explorer. ¿Paralelo o en fila?",
    options: ["Paralelo: es más rápido", "En fila: la salida del explorer cambia la pregunta del planner", "Da igual", "Paralelo, y si falla se repite"],
    answer: 1,
    explanation: "Se secuencia cuando una salida cambia la pregunta siguiente. Correrlos juntos haría planear a ciegas."
  },
  {
    topic: "delegacion",
    prompt: "Dos writers van a modificar el mismo archivo al mismo tiempo. ¿Qué hacés?",
    options: ["Los dejás: después se mezcla", "Uno solo escribe, o cada uno trabaja aislado (por ejemplo, en su propio git worktree)", "Les pedís que se pongan de acuerdo por chat", "Agregás un tercer writer que arbitre"],
    answer: 1,
    explanation: "Varios escritores sobre los mismos archivos producen ediciones en conflicto. Cada writer necesita un alcance propio o una copia aislada."
  },
  {
    topic: "evidencia",
    prompt: "Un minion responde: “Listo, todo funciona”. ¿Qué te falta?",
    options: ["Nada, ya avisó", "Evidencia: diff, comandos que corrió y resultados de las pruebas", "Que lo diga dos veces", "Un resumen más largo"],
    answer: 1,
    explanation: "Un resumen sin citas, comandos ni pruebas puede ocultar lo importante. La coordinación se apoya en artefactos que otra persona pueda revisar."
  },
  {
    topic: "roles",
    prompt: "Dos agentes con el mismo modelo revisan el mismo cambio y coinciden. ¿Qué significa?",
    options: ["Que el cambio está bien, seguro", "Poco: pueden compartir los mismos puntos ciegos", "Que no hace falta testear", "Que el reviewer sobra"],
    answer: 1,
    explanation: "Varios agentes pueden coincidir por compartir modelo, datos o supuestos. Una verificación independiente (pruebas reproducibles) vale más que un voto repetido."
  },
  {
    topic: "delegacion",
    prompt: "Tenés que cambiar un texto en un botón. ¿Armás una manada?",
    options: ["Sí: explorer, planner, writer y verifier", "No: es una tarea chica y clara, se hace directo", "Sí, pero en paralelo", "Sólo un reviewer"],
    answer: 1,
    explanation: "Coordinar cuesta tokens, tiempo y atención humana. No conviene delegar tareas pequeñas, muy acopladas o con un objetivo todavía confuso."
  },
  {
    topic: "evidencia",
    prompt: "El verifier encontró un riesgo y el writer dice que no importa. ¿Quién decide?",
    options: ["El agente que habló último", "El modelo más grande", "Una persona responsable, con la evidencia a la vista", "Se vota entre agentes"],
    answer: 2,
    explanation: "La delegación necesita a alguien que cierre la decisión. Una persona conserva la decisión final y acepta el riesgo."
  },
  {
    topic: "delegacion",
    prompt: "Para entender un bug hay que leer unos cien archivos. ¿Por qué conviene que los lea un minion y no el orquestador?",
    options: ["Porque el minion es un modelo más inteligente", "Para que el orquestador reciba sólo el mapa y su mochila de contexto no se llene", "Porque el orquestador no puede leer archivos", "Para que nadie tenga que revisar el resultado"],
    answer: 1,
    explanation: "El minion gasta su propio contexto leyendo y devuelve un resumen con archivo:línea. El orquestador queda liviano para seguir la conversación y decidir."
  },
  {
    topic: "evidencia",
    prompt: "Un minion encontró un dato clave pero no lo puso en su resumen. Terminó su encargo. ¿Qué pasa con ese dato?",
    options: ["El orquestador lo ve igual, comparten contexto", "Se pierde con la mochila del minion", "Queda guardado en Engram automáticamente", "El próximo minion lo hereda"],
    answer: 1,
    explanation: "Cuando el minion termina, su contexto se descarta. Sólo sobrevive lo que devolvió o lo que escribió en un archivo o una memoria. Por eso el encargo dice qué tiene que volver."
  },
  {
    topic: "delegacion",
    prompt: "Vas a lanzar tres minions writers con partes distintas del mismo pedido. ¿Cómo les pasás el pedido?",
    options: ["Cada uno recibe un resumen distinto escrito por el orquestador", "Un documento con el pedido escrito una vez, y cada encargo apunta a su tarea", "Les copiás el chat entero", "No hace falta: se lo imaginan"],
    answer: 1,
    explanation: "El encargo por referencia evita el teléfono descompuesto: todos leen la misma fuente con las palabras exactas de la persona, y cada uno sabe qué tarea y qué especificaciones le tocan."
  }
];
