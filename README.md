# Expedición IA

Una guía visual y práctica para aprender a usar inteligencia artificial con criterio. La experiencia usa dinosaurios, tarjetas breves y actividades interactivas para avanzar desde lo cotidiano hasta conceptos técnicos.

La portada es el único mapa global. Desde allí se puede entrar a cualquier parada; dentro de cada recorrido, la navegación avanza de una pantalla a la siguiente. Los juegos y evaluaciones aparecen únicamente al final de cada parte.

## Modo presentación

El botón **Presentar** del navbar transforma la ruta actual en diapositivas a pantalla completa. Se puede avanzar con los controles, las flechas, `Page Up` / `Page Down` o la barra espaciadora, y salir con `Escape` o **Salir**. El modo se mantiene al pasar de un nivel al siguiente.

## Recorridos

- **Parte 1 · Primeras huellas:** cuatro niveles para personas sin conocimientos técnicos y un campamento con cuatro juegos.
- **Parte 2 · Territorio técnico:** agentes, contexto y trabajo confiable, con una evaluación final.
- **Parte 3 · Memoria entre sesiones:** por qué los agentes olvidan, cómo usamos Engram y cómo recuerdan Claude, ChatGPT y Gemini, con preguntas finales.
- **Parte 4 · Orquestador y minions:** un agente coordinador que reparte tareas chicas a subagentes de contexto limpio, cuándo ir en paralelo o en fila, qué evidencia pedir y cuándo no delegar, con el juego "Armá la manada" y preguntas de cierre.

[IAventuras](https://oyhamburo.github.io/iaventuras/) sigue siendo un juego independiente y vive en su propio repositorio.

## Desarrollo local

Requiere Node.js 22.23.4 o superior.

```bash
npm install
npm run dev
```

Otros comandos:

```bash
npm run check    # valida Astro y TypeScript
npm run build    # valida y genera el sitio estático en dist/
npm run preview  # sirve el build local
```

## Estructura

```text
src/components/  componentes visuales y juegos
src/data/        contenido estructurado de cada recorrido
src/pages/       rutas del sitio
src/styles/      sistema visual global
public/          favicon y redirecciones desde las URLs anteriores
```

## Publicación

El sitio se construye con [Astro](https://astro.build/) y se publica en GitHub Pages mediante `.github/workflows/deploy.yml`. En la configuración del repositorio, **Pages → Build and deployment → Source** debe estar en **GitHub Actions**.
