import type { QuizQuestion } from "./quiz";

export type MemoryLevel = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  href: string;
  time: string;
};

export const memoryLevels: MemoryLevel[] = [
  {
    id: "olvido",
    number: "M1",
    title: "Por qué el agente olvida",
    tagline: "Dónde puede vivir un recuerdo y qué vale la pena guardar.",
    href: "parte-3/nivel-1/",
    time: "7 min"
  },
  {
    id: "engram",
    number: "M2",
    title: "Engram, la bitácora del equipo",
    tagline: "Cómo guardamos y recuperamos trabajo entre sesiones y agentes.",
    href: "parte-3/nivel-2/",
    time: "9 min"
  },
  {
    id: "productos",
    number: "M3",
    title: "Claude, ChatGPT y Gemini",
    tagline: "Cómo recuerda cada producto y qué no viaja entre ellos.",
    href: "parte-3/nivel-3/",
    time: "8 min"
  }
];

export const memoryTopics = {
  olvido: "Sesiones y olvido",
  engram: "Engram",
  productos: "Memoria de cada producto",
  criterio: "Qué guardar y dónde"
} as const;

export const memoryQuestions: QuizQuestion[] = [
  {
    topic: "olvido",
    prompt: "Ayer un agente encontró la causa de un bug. Hoy abrís una sesión nueva y no sabe nada. ¿Por qué?",
    options: ["El modelo se reentrenó durante la noche", "Cada sesión arranca con un contexto nuevo; lo que no se guardó afuera no vuelve", "La API key cambió", "El agente decidió ocultarlo"],
    answer: 1,
    explanation: "La sesión anterior vivía en su propio contexto. Si nadie dejó el hallazgo en un archivo, una memoria persistente o un resumen, la sesión nueva no tiene de dónde leerlo."
  },
  {
    topic: "criterio",
    prompt: "¿Cuál de estas cosas NO debería guardarse nunca en una memoria persistente?",
    options: ["Por qué elegimos Postgres en lugar de Mongo", "La causa raíz no obvia de un error de pagos", "El token de acceso a producción", "Una tarea pendiente para retomar mañana"],
    answer: 2,
    explanation: "Secretos, credenciales y datos personales quedan fuera de cualquier memoria. Las decisiones con su porqué, las causas raíz y el trabajo pendiente sí valen la pena."
  },
  {
    topic: "engram",
    prompt: "Querés guardar en Engram un aprendizaje nuevo sobre el login. ¿Cuál es el primer paso correcto?",
    options: ["Guardar directamente con mem_save", "Buscar con mem_search si ese tema ya existe", "Borrar las memorias viejas del login", "Pegar el log completo de la sesión"],
    answer: 1,
    explanation: "Primero se busca. Si el tema ya existe, se lee completo y se actualiza con mem_update; sólo un tema realmente nuevo se crea con mem_save. Así no quedan dos verdades compitiendo."
  },
  {
    topic: "engram",
    prompt: "¿Para qué sirve el topic_key de una observación en Engram?",
    options: ["Para cifrar la memoria", "Para identificar un tema estable que se actualiza en lugar de duplicarse", "Para elegir el modelo que responde", "Para darle permisos al agente"],
    answer: 1,
    explanation: "El topic_key nombra el tema. Cuando el conocimiento cambia, se reescribe esa misma observación y lo superado queda como historia dentro del contenido."
  },
  {
    topic: "engram",
    prompt: "Una búsqueda en Engram falla por un error de conexión. ¿Qué conclusión es correcta?",
    options: ["No existe ninguna memoria sobre el tema", "Hay que guardar una memoria nueva por las dudas", "No sabemos si existe: una lectura fallida no prueba ausencia", "Hay que borrar la base"],
    answer: 2,
    explanation: "Que la búsqueda falle no demuestra que el tema no exista. Guardar a ciegas crea duplicados; primero se resuelve la falla o se reporta que la memoria no estuvo disponible."
  },
  {
    topic: "productos",
    prompt: "Le contaste a ChatGPT las convenciones del proyecto. Mañana abrís Claude Code en el mismo repositorio. ¿Las conoce?",
    options: ["Sí, las memorias se sincronizan entre proveedores", "No: la memoria de cada producto es propia; lo compartido tiene que vivir en el repo o en una memoria común", "Sí, si usás el mismo correo", "Sólo si el chat era público"],
    answer: 1,
    explanation: "La memoria de ChatGPT, la de Claude y la de Gemini no viajan entre sí. Para el equipo y para cualquier agente, lo importante va a AGENTS.md, a la documentación o a una memoria compartida como Engram."
  },
  {
    topic: "productos",
    prompt: "En Claude Code, ¿qué diferencia hay entre CLAUDE.md y la auto memory?",
    options: ["Ninguna, son el mismo archivo", "CLAUDE.md lo escribís vos con reglas; la auto memory la escribe Claude con aprendizajes y correcciones", "CLAUDE.md es para el chat web y la auto memory para el celular", "La auto memory bloquea acciones peligrosas"],
    answer: 1,
    explanation: "CLAUDE.md son instrucciones que redacta una persona y se cargan en cada sesión. La auto memory son notas que Claude toma solo, en un MEMORY.md por repositorio. Ninguna de las dos es una regla de seguridad obligatoria."
  },
  {
    topic: "productos",
    prompt: "Querés hacer una consulta en ChatGPT o en Claude sin que use ni cree memorias. ¿Qué usás?",
    options: ["Un chat temporal o incógnito", "Un proyecto nuevo", "Un prompt más corto", "Otro navegador"],
    answer: 0,
    explanation: "El chat temporal de ChatGPT y el chat incógnito de Claude no crean memorias. En ChatGPT, además, podés elegir antes de empezar que no use las existentes."
  },
  {
    topic: "criterio",
    prompt: "Una memoria dice que el endpoint de pagos está en el archivo payments.ts, pero fue escrita hace tres meses. ¿Qué hacés?",
    options: ["La tomás como verdad absoluta", "La usás como pista y la verificás contra el código actual", "La borrás sin mirar", "Le pedís al modelo que adivine"],
    answer: 1,
    explanation: "Una memoria cuenta qué era cierto cuando se escribió. Para decidir, se verifica contra el código, los tests o el sistema actual, y si cambió, se actualiza la memoria."
  },
  {
    topic: "criterio",
    prompt: "¿Dónde conviene dejar “los tests se corren con npm test y requieren Node 22”?",
    options: ["Sólo en la memoria personal de tu chat", "En la documentación del repositorio, porque es una regla estable del proyecto", "En un mensaje privado", "En ningún lado: el agente lo deduce siempre"],
    answer: 1,
    explanation: "Las reglas estables y compartidas viven versionadas con el proyecto. La memoria persistente sirve para decisiones, hallazgos y trabajo en curso que no son instrucciones permanentes."
  }
];
