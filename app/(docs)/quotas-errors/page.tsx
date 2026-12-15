import type { Metadata } from "next";
import Content from "@/content/quotas-errors.mdx";

export const metadata: Metadata = { title: "Cuotas y errores", description: "Cuota compartida entre REST y MCP, límites por tier, avisos por correo y reintentos ante errores HTTP.", alternates: { canonical: "/quotas-errors" } };
export default function Page() { return <Content />; }
