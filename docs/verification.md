# Verificación

Fecha: 22 de noviembre de 2026 (snapshot OpenAPI con folletos informativos CMF, reporte de fondos nuevos, restricción documental de acceso, retorno total y splits de fondos de inversión y ETF, `to_date` en `/days`, `series_count` en ranking AGF y `POST /api/auth/verify-code`). Esta fecha corresponde a la verificación automatizada; la sección Visual corresponde a la revisión del 6 de septiembre de 2026.

## Automatizada

| Comando | Resultado |
| --- | --- |
| `npm run openapi:validate` | PASS — 44 rutas, 46 operaciones |
| `npm run lint` | PASS — sin warnings |
| `npm run typecheck` | PASS — TypeScript strict |
| `npm test` | PASS — 10 archivos, 47 pruebas |
| `npm run build` | PASS — 13 rutas listadas como `○ Static`; 14 páginas estáticas generadas; fuentes Geist self-hosted |
| `npm run check:bundle-secrets` | PASS — 456 artefactos revisados, sin patrones de API key |

## Cobertura de pruebas

- navegación mínima y rutas únicas;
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
- manejo seguro de respuestas binarias PDF en el playground (apertura, descarga y revocación de `ObjectURL`) y detección de parámetros booleanos para selector `true`/`false`;
- autolink seguro de URLs `https://` en `OpenApiMarkdown` sin capturar puntuación final ni esquemas inseguros;
- tipos de parámetro resueltos (`string | null`, `$ref`), enums, defaults y hint numérico en referencia y playground;
- estado pendiente y `CopyButton`;
- esquema de seguridad, headings y breakpoint responsive;
- CSP con `unsafe-eval` limitada al entorno de desarrollo;
- contexto y nombre accesible del buscador dentro de `CommandDialog`.

## Visual

Revisión manual del build de producción en Chrome:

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
