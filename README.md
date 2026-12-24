# Intelligence Layers · by SURUS

Diseño de la experiencia web de Intelligence Layers. Las páginas son artboards de Claude Design (`.dc.html`).

## `site/` · el sitio web

Las páginas elegidas, en el orden en que se recorren:

| Página | Archivo | Qué es |
|---|---|---|
| 1 · Entrada | `site/01-entrada.dc.html` | La puerta de entrada: el diagrama 2D sobre un fondo de grilla que sigue hasta el infinito, con el copy esencial de Intelligence Layers. |
| 2 · Inside the Layer | `site/02-inside-the-layer.dc.html` | Estar adentro de la plataforma, con una empresa ficticia (Valdor Group): el Layer vivo, la operación en curso, la inteligencia acumulada y diseñar una Station. |
| 3 · Training Center | `site/03-training-center.dc.html` | Dominio Medical, una tarea por vez. Pestaña **Plot**: cada modelo contra la frontera de Amazon Bedrock. Pestaña **Live**: los modelos que están entrenando, evaluando o haciendo inferencia. |
| 4 · Impact & outcomes | `site/04-impact.dc.html` | Cinco números protagonistas: trabajo hecho → valor − costo = neto · retorno. Cada uno abre un solo bloque de detalle, en segundo plano. |
| 5 · Backdoor | `site/05-backdoor.dc.html` | La puerta de color, sin texto. La puerta es un botón que lleva al Training Center. |
| 6 · Backdoor 2 | `site/06-backdoor2.dc.html` | La puerta de noche en 3D, con umbrales que avanzan despacio. Al tocarla se atraviesa hasta el Training Center. |

## Páginas web

Estas rutas se abren en cualquier navegador, sin Claude Design:

| Ruta | Sale de |
|---|---|
| `/backdoor` | `site/05-backdoor.dc.html` |
| `/backdoor2` | `site/06-backdoor2.dc.html` |
| `/training-center` | `site/03-training-center.dc.html` (pensado para escritorio; en celular se ve entero pero chico) |

Son archivos estáticos: sirven en cualquier hosting, con la raíz del repo como carpeta pública. Para verlas en local: `python3 -m http.server` y abrir `http://localhost:8000/backdoor/`.

No se editan a mano. Se cambia el artboard en `site/` y se regeneran con `python3 tools/build.py`. `lib/dc.js` es el runtime mínimo que usan.

## `experiments/` · exploraciones

Todo lo que se probó y no quedó en el sitio, guardado como histórico.

- `experiments/training-center/`
  - `Training.dc.html`: primer Training Center (histórico).
  - `TC-Territory`, `TC-Organism`, `TC-School`, `TC-Lab`: las direcciones A, B, C y D. La D es la base del Training Center del sitio.
  - `TC-Explore`: abanico de partículas (E).
  - `TC-F1-Overview`, `TC-F2-Trajectory`, `TC-F3-Contexts`, `TC-F4-Training`: segunda iteración a partir de la D.
  - `TC-G-Live`: lista viva de solo lectura, a escala chica.
- `experiments/impact/`: versiones v1 a v8 de Impact, de la primera (dashboard completo) a la del detalle con velo y panel.
- `experiments/og-image/`: ideas para la imagen de preview y los posteos (OG 1 a 12, seeds de Silencio, puertas 3D y puertas 2D).
- `experiments/IDEAS.md`: ideas guardadas para retomar.
- `experiments/canvas.json`: índice del canvas de Claude Design donde viven todas las páginas.

La rama `inside-the-layer-v1` conserva la primera versión aprobada de Inside the Layer.
