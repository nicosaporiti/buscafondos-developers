import type { Metadata } from "next";
import Link from "next/link";
import { ApiReference } from "@/components/api-reference";
import { openApiDocument } from "@/lib/openapi/document";

export const metadata: Metadata = { title: "Referencia API", description: "Endpoints, parámetros, respuestas y modelos generados desde OpenAPI.", alternates: { canonical: "/reference" } };

export default function ReferencePage() {
  return (
    <>
      <h1>Referencia API</h1>
      <p>
        La referencia REST se genera desde el snapshot versionado de <code>api.buscafondos.com/openapi.json</code> (OpenAPI {openApiDocument.openapi}).
        Descripciones, parámetros y ejemplos se muestran tal como los declara el contrato.
        Las <Link href="/quotas-errors">cuotas</Link> y las <Link href="/mcp">herramientas MCP</Link> se documentan por separado.
      </p>
      <ApiReference />
    </>
  );
}
