import { CodeExample } from "./code-example";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { openApiDocument } from "@/lib/openapi/document";
import { accessLabel, curlExample, groupedOperations, operationAnchor, parameterDefault, parameterOptions, parameterType } from "@/lib/openapi/operations";
import type { OpenApiOperation, OpenApiParameter } from "@/lib/openapi/schema";
import { OpenApiMarkdown } from "./openapi-markdown";

function JsonSchema({ value }: { readonly value: unknown }) {
  return <CodeExample language="json" title="Schema" code={JSON.stringify(value, null, 2)} />;
}

type MediaTypeBody = Readonly<{
  schema?: Readonly<Record<string, unknown>>;
  example?: unknown;
  examples?: Readonly<Record<string, unknown>>;
}>;

type NamedExample = Readonly<{
  key: string;
  title: string;
  value: unknown;
}>;

type ResponseHeader = Readonly<{
  name: string;
  type?: string;
  description?: string;
}>;

function firstContent(response: { readonly content?: Readonly<Record<string, MediaTypeBody>> }) {
  const entry = Object.entries(response.content ?? {})[0];
  return entry ? { mediaType: entry[0], body: entry[1] } : undefined;
}

function namedExamples(examples: Readonly<Record<string, unknown>> | undefined): readonly NamedExample[] {
  if (!examples) return [];
  return Object.entries(examples).flatMap(([key, entry]) => {
    if (typeof entry !== "object" || entry === null || !("value" in entry)) return [];
    const record = entry as Readonly<{ summary?: unknown; value: unknown }>;
    const summary = typeof record.summary === "string" && record.summary.trim() !== "" ? record.summary : key;
    return [{ key, title: `Ejemplo · ${summary}`, value: record.value }];
  });
}

function responseHeaders(headers: Readonly<Record<string, unknown>> | undefined): readonly ResponseHeader[] {
  if (!headers) return [];
  return Object.entries(headers).map(([name, entry]) => {
    if (typeof entry !== "object" || entry === null) return { name };
    const record = entry as Readonly<{ description?: unknown; schema?: Readonly<Record<string, unknown>> }>;
    const description = typeof record.description === "string" ? record.description : undefined;
    const type = record.schema && typeof record.schema === "object" ? parameterType(record.schema) : undefined;
    return { name, type, description };
  });
}

function ResponseBody({ mediaType, body }: { readonly mediaType: string; readonly body: MediaTypeBody }) {
  if (body.example !== undefined) {
    return <CodeExample language="json" title="Ejemplo" code={JSON.stringify(body.example, null, 2)} />;
  }
  const examples = namedExamples(body.examples);
  if (examples.length > 0) {
    return (
      <>
        {examples.map((item) => (
          <CodeExample key={item.key} language="json" title={item.title} code={JSON.stringify(item.value, null, 2)} />
        ))}
      </>
    );
  }
  if (mediaType === "application/pdf") {
    return <p>Documento binario PDF (<code>{mediaType}</code>).</p>;
  }
  if (body.schema) {
    return <JsonSchema value={body.schema} />;
  }
  return <p>Sin schema declarado.</p>;
}

function RequestBody({ body }: { readonly body: NonNullable<OpenApiOperation["requestBody"]> }) {
  return (
    <div className="request-body-section">
      <h4>Cuerpo del request</h4>
      {body.description ? <OpenApiMarkdown source={body.description} parentHeadingLevel={4} /> : null}
      {Object.entries(body.content).map(([mediaType, content]) => (
        <div key={mediaType}>
          <p className="media-type">{mediaType} <small>{body.required ? "requerido" : "opcional"}</small></p>
          {content.example !== undefined ? <CodeExample language="json" title="Ejemplo" code={JSON.stringify(content.example, null, 2)} /> : content.schema ? <JsonSchema value={content.schema} /> : <p>Sin schema declarado.</p>}
        </div>
      ))}
    </div>
  );
}

function ParameterRow({ parameter }: { readonly parameter: OpenApiParameter }) {
  const options = parameterOptions(parameter.schema, openApiDocument);
  const defaultValue = parameterDefault(parameter.schema);
  return (
    <tr>
      <td><code>{parameter.name}</code>{parameter.required ? <small>requerido</small> : null}</td>
      <td>{parameter.in}</td>
      <td><code>{parameterType(parameter.schema)}</code>{options ? <small className="parameter-options">{options.map((option) => <code key={option}>{option}</code>)}</small> : null}</td>
      <td>{parameter.description ?? "Sin descripción."}{defaultValue !== undefined ? <small className="parameter-default">Por defecto: <code>{defaultValue}</code></small> : null}</td>
    </tr>
  );
}

export function ApiReference() {
  const groups = groupedOperations(openApiDocument);
  const models = openApiDocument.components?.schemas ?? {};

  return (
    <div className="api-reference-layout">
      <nav className="tag-navigation" aria-label="Áreas de la API">
        <span>Áreas</span>
        {groups.map((group) => <a key={group.tag} href={`#tag-${group.tag.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{group.tag}<small>{group.operations.length}</small></a>)}
        <a href="#models">Modelos<small>{Object.keys(models).length}</small></a>
      </nav>
      <div className="reference-content">
        {groups.map((group) => (
          <section className="reference-tag" key={group.tag} id={`tag-${group.tag.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
            <header><h2>{group.tag}</h2>{group.description ? <OpenApiMarkdown source={group.description} parentHeadingLevel={2} /> : null}</header>
            {group.operations.map((documented) => {
              const { method, path, operation, parameters } = documented;
              const access = accessLabel(path, operation);
              return (
                <article className="operation" key={`${method}-${path}`} id={operationAnchor(method, path)}>
                  <div className="operation-heading">
                    <span className="method" data-method={method}>{method.toUpperCase()}</span>
                    <code>{path}</code>
                    <span className="access">{access}</span>
                  </div>
                  <h3>{operation.summary ?? operation.operationId ?? path}</h3>
                  {operation.description ? <OpenApiMarkdown source={operation.description} parentHeadingLevel={3} /> : null}
                  {parameters.length > 0 ? (
                    <div className="parameter-section"><h4>Parámetros</h4><div className="table-scroll"><table><thead><tr><th scope="col">Nombre</th><th scope="col">Ubicación</th><th scope="col">Tipo</th><th scope="col">Descripción</th></tr></thead><tbody>{parameters.map((parameter) => <ParameterRow key={`${parameter.in}-${parameter.name}`} parameter={parameter} />)}</tbody></table></div></div>
                  ) : null}
                  {operation.requestBody ? <RequestBody body={operation.requestBody} /> : null}
                  <CodeExample title="curl" language="bash" code={curlExample(documented)} />
                  <div className="response-section"><h4>Respuestas</h4>
                    <Accordion type="multiple">
                      {Object.entries(operation.responses).map(([status, response]) => {
                        const content = firstContent(response);
                        const headers = responseHeaders(response.headers);
                        return (
                          <AccordionItem value={status} key={status}>
                            <AccordionTrigger headingLevel="h5"><span><span className="status-code">{status}</span> {response.description}</span></AccordionTrigger>
                            <AccordionContent>
                              {headers.length > 0 ? (
                                <div className="response-headers">
                                  <p className="response-headers-title">Cabeceras declaradas</p>
                                  <dl>
                                    {headers.map((header) => (
                                      <div key={header.name}>
                                        <dt><code>{header.name}</code>{header.type ? <small>{header.type}</small> : null}</dt>
                                        <dd>{header.description ?? "Sin descripción."}</dd>
                                      </div>
                                    ))}
                                  </dl>
                                </div>
                              ) : null}
                              {content ? <><p className="media-type">{content.mediaType}</p><ResponseBody mediaType={content.mediaType} body={content.body} /></> : <p>Sin cuerpo de respuesta declarado.</p>}
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </div>
                </article>
              );
            })}
          </section>
        ))}
        <section className="reference-tag" id="models"><header><h2>Modelos</h2><p>Schemas publicados en el snapshot OpenAPI.</p></header>
          <Accordion type="multiple" className="models-list">{Object.entries(models).map(([name, schema]) => <AccordionItem key={name} value={name}><AccordionTrigger><code>{name}</code></AccordionTrigger><AccordionContent><JsonSchema value={schema} /></AccordionContent></AccordionItem>)}</Accordion>
        </section>
      </div>
    </div>
  );
}
