import type { Metadata } from "next";
import Content from "@/content/changelog.mdx";

export const metadata: Metadata = { title: "Changelog", description: "Bitácora de cambios del portal, la API REST y el servidor MCP de BuscaFondos.", alternates: { canonical: "/changelog" } };
export default function Page() { return <Content />; }
