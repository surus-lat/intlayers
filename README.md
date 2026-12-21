# Intelligence Layers

Página de Intelligence Layers (by SURUS): el pipeline hacia /triage como ejemplo de una Station, sobre un fondo de grilla en fuga infinita.

## Contenido

- `design/Main.dc.html`: la puerta de entrada (fuente del artboard de Claude Design, formato `.dc.html`).
- `design/Platform.dc.html`: Inside the Layer: la plataforma por dentro, una consola demo de una empresa ficticia (Valdor Group) operando sobre su Layer.
- `design/Training.dc.html`: Training Center (versión histórica), donde se construye la inteligencia propia: benchmarks por outcome de negocio contra modelos de Amazon Bedrock, head to head, de dónde sale la ventaja y las decisiones del C-level. Se abre y se edita desde el canvas de diseño. No corre solo en un navegador, porque necesita el runtime del canvas.
- Diseño en vivo: https://claude.ai/artifact/LTEENyDoWYcYfYgU4mJhSG

- `design/TC-*.dc.html`: cuatro direcciones nuevas para el Training Center, una por página del canvas: A · Territory, B · Organism, C · School, D · Lab.

- `design/TC-Lab.dc.html`: dirección D elegida, con selector de tareas (dominio Medical fijo).
- `design/TC-Explore.dc.html`: exploración en abanico (E).
- `design/TC-F*.dc.html`: segunda iteración a partir de la D: F1 Overview, F2 Trajectory, F3 Contexts, F4 In training.
- `design/TC-G-Live.dc.html`: lista viva de solo lectura (entrenando, evaluando, en producción), a escala Intelligence Layers.
- `design/TC-Lab-v2.dc.html`: **Training Center actual.** La D con una pestaña Plot / Live; Live muestra, en el lugar del gráfico, los modelos de la tarea elegida que están entrenando, evaluando o haciendo inferencia.
- `design/Impact.dc.html`: Impact & outcomes. Cinco tarjetas (trabajo hecho → valor − costo = neto · retorno). Cada una de las cuatro primeras abre un solo bloque de detalle, colgado de su tarjeta, con la única señal que se gana el lugar; el resto queda vacío.
- `design/IDEAS.md`: ideas guardadas (dónde querés estar en la frontera).

## Estado

En diseño. El panel flotante de ajustes (velocidad del fondo, cuadraditos de color, mostrar u ocultar Stations, reset) es una herramienta de exploración y se saca cuando se fijen los valores.
