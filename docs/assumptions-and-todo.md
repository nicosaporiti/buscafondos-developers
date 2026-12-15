# Supuestos y trabajo pendiente

## Supuestos aplicados

- Español de Chile es el idioma inicial y único.
- `https://developers.buscafondos.com` es el dominio canónico del portal.
- El flujo oficial de keys permanece en `api.buscafondos.com/register`.
- El backend es privado. El portal no enlaza al repositorio; el canal de soporte técnico es `api@buscafondos.com`.
- No existe status page externa ni SLA confirmado.
- El snapshot de producción define la referencia REST. La política de uso y los esquemas de las herramientas complementan la documentación de cuotas y MCP.
- Con una sola persona mantenedora, componentes locales y scripts directos pesan menos que un CMS o un pipeline externo.

## Mantenimiento pendiente

- Revisar CSP en preview si Vercel añade scripts operativos necesarios.
- Definir proceso de releases y frecuencia de actualización del snapshot.
- Añadir monitoreo de enlaces y accesibilidad automatizada en CI.
- Evaluar versionado de API antes de introducir cambios incompatibles.

## Futuro, fuera del alcance actual

- Login y dashboard de consumo.
- Rotación o revocación de keys desde el portal.
- SDKs generados.
- Analytics con política de privacidad y redacción de URLs.
- Búsqueda full-text indexada si el volumen de documentación lo exige.
