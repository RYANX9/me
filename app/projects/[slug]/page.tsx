import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { fitSize, getNextProject, getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title}, Ahmed Messaad` : "Project, Ahmed Messaad" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const nextTwo = [
    getNextProject(slug),
    getNextProject(getNextProject(slug).slug),
  ].filter((n, i, a) => n.slug !== slug && a.findIndex((m) => m.slug === n.slug) === i);
  const titleSize = fitSize(p.title, 176);

  return (
    <div className="scope-case">
      <div
        className="page rs-page"
        style={{
          width: "100%",
          minHeight: "2700px",
          background: "#E4E2DD",
          color: "#222220",
          boxSizing: "border-box",
          padding: "48px 56px 0",
          fontFamily: "'Hanken Grotesk',sans-serif",
        }}
      >
        <h1
          className="serif rs-nowrap rs-fs"
          style={
            {
              margin: "96px 0 0",
              fontSize: `${titleSize}px`,
              textAlign: "center",
              whiteSpace: "nowrap",
              "--fs": `${titleSize}px`,
            } as CSSProperties
          }
        >
          {p.title}
        </h1>

        <section
          className="rs-flex"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "28px",
            marginTop: "72px",
          }}
        >
          <p
            className="serif rs-nowrap rs-fs"
            style={
              {
                fontSize: "100px",
                whiteSpace: "nowrap",
                "--fs": "100px",
              } as CSSProperties
            }
          >
            {p.leftWord}
          </p>
          <div
            className="tile rs-box"
            style={{
              width: "300px",
              height: "380px",
              flex: "none",
              backgroundImage: `url(/images/projects/${p.slug}.jpg)`, backgroundSize: "cover", backgroundPosition: "center",
            }}
          >
            <ol className="stages">
              {p.stages.map((s, i) => (
                <li key={s}>
                  <span className="lab">{String(i + 1).padStart(2, "0")}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <p
            className="serif rs-nowrap rs-fs"
            style={
              {
                fontSize: "100px",
                whiteSpace: "nowrap",
                "--fs": "100px",
              } as CSSProperties
            }
          >
            {p.rightWord}
          </p>
        </section>

        <p
          className="txt"
          style={{
            maxWidth: "40rem",
            margin: "32px auto 0",
            textAlign: "center",
            fontSize: "22px",
            lineHeight: "1.4",
          }}
        >
          {p.desc}
        </p>

        <section
          className="rs-grid rs-mt"
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(12,minmax(0,1fr))",
              columnGap: "24px",
              marginTop: "160px",
              "--mt": "160px",
            } as CSSProperties
          }
        >
          <dl
            className="facts"
            style={{ gridColumn: "1 / span 3", margin: "0" }}
          >
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.body}
                  {f.links?.map((l, i) => (
                    <span key={l.href}>
                      {(f.body || i > 0) && " "}
                      <a
                        href={l.href}
                        style={{
                          textDecoration: "underline",
                          textUnderlineOffset: ".25em",
                        }}
                      >
                        {l.text}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="body" style={{ gridColumn: "5 / span 8" }}>
            {p.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <nav
          className="rs-mt"
          aria-label="Next projects"
          style={
            {
              marginTop: "160px",
              borderTop: "1px solid #C8C7C1",
              paddingTop: "40px",
              "--mt": "160px",
            } as CSSProperties
          }
        >
          <p className="lab" style={{ margin: "0" }}>
            Next projects
          </p>
          <div
            className="rs-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,minmax(0,1fr))",
              columnGap: "24px",
              marginTop: "24px",
            }}
          >
            {nextTwo.map((n) => (
              <div key={n.slug}>
                <Link
                  href={`/projects/${n.slug}`}
                  className="serif rs-fs"
                  style={
                    {
                      display: "inline-block",
                      fontSize: "56px",
                      "--fs": "56px",
                    } as CSSProperties
                  }
                >
                  {n.title}
                </Link>
                <p
                  style={{
                    margin: "16px 0 0",
                    maxWidth: "32rem",
                    font: "400 16px/1.6 'Hanken Grotesk',sans-serif",
                    color: "#5C5C56",
                  }}
                >
                  {n.desc} {n.status}
                </p>
              </div>
            ))}
          </div>
        </nav>
        <div style={{ height: "120px" }}></div>
      </div>
    </div>
  );
}
