import type { Metadata } from "next";
import Content from "@/content/mcp.mdx";

export const metadata: Metadata = {
  title: "Servidor MCP",
  description: "Conecta un agente a BuscaFondos por Streamable HTTP. Consulta herramientas, límites sin clave, cuota compartida con REST y errores.",
  alternates: { canonical: "/mcp" },
};

export default function Page() {
  return <Content />;
}
