# Verificación

Revisión del 15 de diciembre de 2026 frente al backend hasta `690d382`, el contrato de producción, la [política de uso](https://api.buscafondos.com/policy) y el conector MCP.

## Contraste de la documentación

- `npm run openapi:update` descargó OpenAPI 3.1.0 sin diferencias respecto del snapshot del 22 de noviembre. El portal y `GET /health` respondieron correctamente.
- Las 14 herramientas de [Servidor MCP](../content/mcp.mdx) coinciden con las del conector. El ejemplo de `search_funds` devolvió dos filas con ID y el total previo a la paginación. Los límites, el consumo compartido y los avisos se contrastaron con el código y la política pública. No se agotó una cuota real ni se provocaron envíos de correo.
- Se verificaron 255 enlaces internos y sus fragmentos en las 10 páginas de contenido generadas, además de los canonical, la inclusión de `/mcp` en el sitemap y la exclusión de `/playground`. Los enlaces locales del README y de `docs/` tienen destino.
- Se ejecutó el ejemplo TypeScript de inicio con una respuesta simulada y se comprobó la sintaxis de Python y Bash. El ejemplo de reintentos pasó seis casos simulados (`401`, `403`, ambos tipos de `429`, `503` con espera explícita y cuatro fallos consecutivos).
- Tras la revisión independiente se precisaron la paginación por serie con `earlier_to_date` y el manejo de errores sin código numérico. Pasaron las 55 pruebas locales de precios, robustez y acceso MCP del backend con `mcp==1.30.0` y `posthog==8.9.1`.

## Automatizada

| Comando | Resultado |
| --- | --- |
| `npm run openapi:validate` | PASS — 44 rutas, 46 operaciones |
| `npm run lint` | PASS — sin warnings |
| `npm run typecheck` | PASS — TypeScript strict |
| `npm test` | PASS — 10 archivos, 47 pruebas |
| `npm run build` | PASS — 14 rutas estáticas listadas, 15 páginas generadas |
| `npm run check:bundle-secrets` | PASS — 462 artefactos revisados, sin patrones de API key |

## Cobertura de pruebas

- navegación con guía MCP y rutas únicas;
- conservación de operaciones/tags del snapshot;
- distinción entre `/health` público y endpoints con `X-Api-Key`;
- render de tags, endpoint y modelos reales de la referencia;
- construcción de URLs y encoding del playground;
- key solo en header, nunca en URL ni storage, y limpieza explícita;
- curl generado según método y body;
- renderizado de `requestBody` y query params requeridos;
- presencia de `/api/real_assets/{asset_id}/returns`, `/api/compare` y `/api/screener` con `X-Api-Key`, orden del tag declarado `Fund Returns` y conservación de los tags no declarados `Reports` e `Investment Funds`;
- cinco rutas GET `/api/fi/instruments…` con `X-Api-Key`, `asset_id` como `string` no numérico, opciones de `vehicle` con default `mutual_fund` y `scope=all` declarado como `const`;
- nuevas operaciones `/api/real_assets/{asset_id}/fact_sheet`, `/api/real_assets/{asset_id}/fact_sheet.pdf`, `/api/real_assets/{asset_id}/access-restriction`, `/api/reports/new-funds` y `POST /api/auth/verify-code`, más `to_date` y `return_basis` en `/days`, `cached_only` y `include_restricted`;
- renderizado de `examples` plural, cabeceras declaradas (`X-Fact-Sheet-Sent-At`) y respuestas `application/pdf` en la referencia;
- manejo seguro de respuestas binarias PDF en el playground (descarga y revocación de `ObjectURL`) y detección de parámetros booleanos para selector `true`/`false`;
- autolink seguro de URLs `https://` en `OpenApiMarkdown` sin capturar puntuación final ni esquemas inseguros;
- tipos de parámetro resueltos (`string | null`, `$ref`), enums, defaults y hint numérico en referencia y playground;
- estado pendiente y `CopyButton`;
- esquema de seguridad, headings y breakpoint responsive;
- CSP con `unsafe-eval` limitada al entorno de desarrollo;
- contexto y nombre accesible del buscador dentro de `CommandDialog`.

## Revisión visual histórica

Revisión manual del 6 de septiembre de 2026 en Chrome, anterior a la guía MCP.

- desktop: home, quickstart, referencia y playground a 1440 px, sin overflow horizontal;
- móvil: home, quickstart, referencia y playground a 390 px, sin overflow horizontal;
- botón primario con texto visible en tema claro y oscuro; sidebar alineado bajo el header;
- sidebar trigger móvil expuesto como `Abrir navegación de documentación`;
- input de API key con label visible en el playground;
- tema claro y oscuro verificados;
- consola del home sin warnings ni errores;
- breakpoints intermedios revisados a 768 y 901 px.

Capturas:

- [Home desktop oscuro](../artifacts/screenshots/home-desktop-dark.png)
- [Home desktop claro](../artifacts/screenshots/home-desktop-light.png)
- [Quickstart desktop](../artifacts/screenshots/quickstart-desktop-dark.png)
- [Referencia desktop claro](../artifacts/screenshots/reference-desktop-light.png)
- [Playground desktop claro](../artifacts/screenshots/playground-desktop-light.png)
- [Home móvil](../artifacts/screenshots/home-mobile-dark.png)
- [Quickstart móvil](../artifacts/screenshots/quickstart-mobile-dark.png)
- [Referencia móvil](../artifacts/screenshots/reference-mobile-dark.png)
- [Playground móvil](../artifacts/screenshots/playground-mobile-dark.png)
