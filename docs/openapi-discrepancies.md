# Discrepancias observadas

El 15 de diciembre de 2026 se volvió a descargar el OpenAPI de producción. Coincide con el snapshot del 22 de noviembre de 2026. Las 44 rutas y 46 operaciones describen REST. La [política de uso](https://api.buscafondos.com/policy) y las herramientas de MCP cubren comportamientos adicionales.

## Cuotas y MCP fuera del contrato REST

- El snapshot omite el límite por IP, las cuotas por tier, los avisos por correo y el acceso anónimo a MCP. El portal explica estos límites en [Cuotas y errores](../content/quotas-errors.mdx) y [Servidor MCP](../content/mcp.mdx).
- `GET /api/key/info` no define el esquema de `data.attributes`. Desde el 13 de diciembre, `requests_today` de una clave con cuota incluye las unidades de REST y MCP. Una sola llamada MCP puede consumir varias unidades. Si el contador falla, el campo puede ser `null`.
- `/mcp` se descubre por el protocolo MCP. Sus errores de herramienta pueden llegar con HTTP `200` e `isError: true`. La referencia y el playground mantienen el inventario REST.
- El catálogo por administradora conserva el mismo ejemplo en OpenAPI. Desde el 28 de noviembre, la moneda y la categoría se leen del último corte publicable o de la última observación del fondo si falta en ese corte.

## Inventario escrito rezagado

El inventario narrativo previo enumera 13 endpoints GET. El snapshot del 22 de noviembre de 2026 contiene 44 rutas y 46 operaciones (el del 11 de octubre tenía 39 y 41; el del 6 de septiembre, 34 y 36; el del 26 de agosto, 31 y 33). Entre las operaciones presentes en OpenAPI pero ausentes de ese inventario están:

- `GET /api/real_assets/{asset_id}/expense_ratio/history`
- `GET /api/market-summary`
- `GET /api/families/{family_rar}/index`
- `GET /api/benchmarks`
- `GET /api/benchmarks/{family_rar}/prices`
- `GET /api/reports/tac-changes`
- `GET /api/key/info`
- rutas de cuenta bajo `/api/auth`, `/api/me` y `/api/alerts` (incluida `POST /api/auth/verify-code` desde el 22 de octubre de 2026)
- desde el 6 de septiembre de 2026: `GET /api/real_assets/{asset_id}/returns`, `GET /api/compare` y `GET /api/screener`
- desde el 8 de octubre de 2026: las cinco rutas `GET /api/fi/instruments…` de fondos de inversión y ETF
- desde el 4 de noviembre de 2026: `GET /api/real_assets/{asset_id}/access-restriction`
- desde el 14 de noviembre de 2026: `GET /api/reports/new-funds`, `GET /api/real_assets/{asset_id}/fact_sheet` y `GET /api/real_assets/{asset_id}/fact_sheet.pdf`

El inventario narrativo por sí solo no representa el contrato completo; el snapshot OpenAPI es la fuente de verdad.

## Bearer no expresado como security scheme

La API acepta `Authorization: Bearer bf_…` y la política pública lo documenta. OpenAPI define solo `X-Api-Key`, por lo que los generadores de SDK no descubrirán Bearer. El portal recomienda `X-Api-Key` y presenta Bearer como alternativa de runtime con esta advertencia.

## Errores del middleware ausentes de operaciones

La mayoría de las operaciones protegidas no declaran respuestas `401`, `429` o `503` en OpenAPI, aunque la API las produce. El portal documenta ese comportamiento en la guía de cuotas; la referencia generada no agrega respuestas que el contrato no declara.

## Schemas incompletos

Varias respuestas declaran `schema: {}` aunque incluyen ejemplos. La referencia muestra el ejemplo disponible y el schema vacío tal como está. No se infieren campos desde la documentación narrativa.

## OpenAPI solo representa X-Api-Key

Las operaciones de cuenta no llevan `X-Api-Key` porque usan su propio contrato (cookie/sesión). El playground las excluye; ofrece solo `/health` y los GET protegidos por el esquema de API pública.

## Tags `Reports` e `Investment Funds` no declarados

`GET /api/reports/tac-changes` y (desde el 14 de noviembre de 2026) `GET /api/reports/new-funds` llevan el tag `Reports`, que la lista `tags` del documento no incluye. `groupedOperations` conserva ambas operaciones y agrupa los tags no declarados después de los declarados, sin descripción; el home muestra "Sin descripción en el contrato." para esa área. `Fund Returns` tuvo el mismo problema en la primera publicación del 6 de septiembre de 2026 y el backend lo corrigió el mismo día.

Desde el 8 de octubre de 2026 ocurre lo mismo con las cinco rutas `/api/fi/instruments…`, que llevan el tag `Investment Funds`. El home las muestra en esa área con "Sin descripción en el contrato." hasta que el backend declare el tag.

## Respuestas `503` declaradas parcialmente

`GET /api/all-funds`, `GET /api/real_assets/{asset_id}/returns`, `GET /api/compare`, `GET /api/screener`, `GET /api/agf_stats/evolution`, `GET /api/real_assets/{asset_id}/days`, `GET /api/real_assets/{asset_id}/fact_sheet`, `GET /api/real_assets/{asset_id}/fact_sheet.pdf` y `GET /api/reports/new-funds` declaran `503`; el resto de las operaciones protegidas siguen sin declararlo aunque el middleware puede producirlo. La guía de cuotas describe el comportamiento general.

## Campos de `/api/all-funds` sin schema

Desde el 2 de octubre de 2026, `GET /api/all-funds` incluye `price_as_of_date` y `seriesContinuity` en cada fila. El `200` sigue declarando `schema: {}` y el ejemplo publicado no muestra esos campos. El changelog los describe; la referencia generada no los infiere. `SeriesContinuity` sí está declarado como modelo porque lo usa `MarketAttributes` (`/api/compare` y `/api/screener`).

## Rutas de fondos de inversión sin schema ni ejemplo

Las cinco operaciones `GET /api/fi/instruments…` declaran `200` con `schema: {}` y sin ejemplo, a diferencia de `/api/all-funds`, que al menos publica un ejemplo. Tampoco declaran el `404` de instrumento no publicado, el `400` de `month` mal formado en las rutas de cartera ni el `503` que producen cuando el servicio de fondos de inversión no está disponible. Un rango de fechas invertido en `/prices` produce `422` con `detail` de tipo texto, aunque el contrato declara `HTTPValidationError`. Cuando se aplica el ajuste por divisiones, `/prices` conserva `close` y agrega `adjusted_close`, `meta.split_adjusted` y `meta.quota_splits`. Sus respuestas usan `data` y `meta`, pero no siguen JSON:API de forma uniforme: catálogo, detalle y precios entregan objetos planos (el catálogo con `id`, sin `type` ni `attributes`), y las rutas de cartera entregan `type` y `attributes` sin `id`. El changelog del 8 de octubre de 2026 describe los campos a partir del código del backend; la referencia generada no los infiere.

## Variantes de `/api/all-funds` por vehículo sin schema

`vehicle` está declarado como parámetro, pero las filas de ETF y fondos de inversión (`serieId` UUID, `ticker`, `price_source`, `price_basis`, `price_status`, `series_status`, `patrimony_as_of_date`, `risk_unavailable_reason`) y los campos de `meta` con `vehicle=all` (`etfAgfCount`, `investmentFundAgfCount`, `datesByVehicle`) no aparecen en el contrato. El ejemplo publicado solo agrega `vehicle: "mutual_fund"` a la fila de fondo mutuo.

## `503` de `scope=all` sin declarar

`GET /api/asset_providers` declara `200` y `422`. Con `scope=all` también puede responder `503` cuando el servicio de fondos de inversión no está disponible; ese código no figura en el contrato.

## `asset_id` como string (y excepción en `/access-restriction`)

Las siete rutas `/api/real_assets/{asset_id}/*` compartidas con fondos de inversión y ETF (`/days`, `/returns`, `/expense_ratio`, `/expense_ratio/history`, `/risk_metrics`, `/fact_sheet` y `/fact_sheet.pdf`) declaran `asset_id` como `string` con un `pattern` que acepta un número de hasta 10 dígitos o un UUID. El `pattern` admite hasta 9.999.999.999, pero `/returns` sigue rechazando con `422` los valores sobre 4.294.967.295 y las demás rutas responden `404`.

En cambio, `GET /api/real_assets/{asset_id}/access-restriction` (solo fondos mutuos) declara `asset_id` como `integer` y no declara el `404` que produce para IDs desconocidos. Entre las rutas `/api/real_assets/*`, el playground aplica teclado numérico únicamente a esa y no a las siete con `asset_id` de tipo `string`.

## Descripción de `/api/all-funds` en inglés

Desde el 8 de octubre de 2026 la descripción de `GET /api/all-funds` en OpenAPI está en inglés y describe detalles de implementación ("FM by default; … materialized offline"). La referencia la muestra tal como viene del contrato. Corresponde pedir al backend una descripción pública en español.

## `Cache-Control` en respuestas autenticadas

Las respuestas autenticadas, incluidas las de `/api/fi/*`, llevan `Cache-Control: private, no-store, max-age=0`. El contrato no lo declara.

## Cabeceras de `fact_sheet.pdf` no expuestas por CORS

`GET /api/real_assets/{asset_id}/fact_sheet.pdf` declara la cabecera `X-Fact-Sheet-Sent-At` en OpenAPI y devuelve además `Content-Disposition: inline; filename="folleto-….pdf"`. Sin embargo, la configuración CORS del backend solo expone `Retry-After` y `X-RateLimit-*`, por lo que clientes en navegador (incluido el playground) no pueden leer `X-Fact-Sheet-Sent-At` ni el nombre de archivo de `Content-Disposition` hasta que el backend los agregue a `Access-Control-Expose-Headers`.

## Ejemplos de `fact_sheet` sin schema y omisión de campos `null`

`GET /api/real_assets/{asset_id}/fact_sheet` declara `200` con `schema: {}` y tres ejemplos bajo `examples` (`default`, `cached_only` y `cached_only_without_cache`). En el ejemplo `cached_only_without_cache` publicado por OpenAPI no figuran los campos `available: null`, `checkedAt: null` y `stale: null` que el backend sí devuelve en runtime y describe en el texto de la operación. La referencia muestra los tres ejemplos tal como vienen en el contrato.

## Campos de restricción de acceso y splits sin schema en rutas con `schema: {}`

`access_restriction` y `access_restriction_source` están declarados en `SeriesAccess` y `MarketAttributes` (`/api/compare` y `/api/screener`), pero las respuestas `200` de `/api/all-funds`, `/api/conceptual_assets/{concept_id}/real_assets` y `/api/reports/tac-changes` siguen declarando `schema: {}` sin reflejar esos campos ni tampoco `split_adjusted` / `quota_splits` en filas de fondos de inversión y ETF de `/api/all-funds`. De modo similar, `/api/reports/new-funds` y `/api/agf_stats/ranking` declaran `schema: {}`, aunque sus ejemplos `200` sí incluyen `meta.total` y `series_count`.

## Respuestas `422` de `/returns` y `/days`

`GET /api/real_assets/{asset_id}/returns` describe el `422` solo para fechas inválidas o futuras. Para FI y ETF, `return_basis=total` admite `valuation=accounting`. Combinarlo con otra valoración puede producir `422` con `detail` de tipo texto. Si el modo solicitado está deshabilitado, responde `503`.

Desde la incorporación de `return_basis` en `GET /api/real_assets/{asset_id}/days`, la respuesta `422` solo declara una descripción textual ("Fecha o modo inválido; total sólo admite FI") y dejó de declarar el schema `HTTPValidationError` en OpenAPI.
