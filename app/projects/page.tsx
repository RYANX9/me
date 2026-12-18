import Link from "next/link";
import type { CSSProperties } from "react";
import { categories, projects } from "@/lib/projects";

export const metadata = {
  title: "Projects, Ahmed Messaad",
  description:
    "All twelve projects, each with its status and the stages its description names.",
};

const chipActive: CSSProperties = {
  padding: "10px 16px",
  background: "#222220",
  color: "#E4E2DD",
};
const chipIdle: CSSProperties = {
  padding: "10px 16px",
  border: "1.5px solid #222220",
};

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const active = categories.some((c) => c.key === cat)
    ? (cat as string)
    : "all";
  const shown =
    active === "all"
      ? projects
      : projects.filter((p) => p.categoryKey === active);

  return (
    <div className="scope-projects">
      <div
        className="page rs-page"
        style={{
          width: "100%",
          background: "#E4E2DD",
          color: "#222220",
          boxSizing: "border-box",
          padding: "48px 56px 72px",
          fontFamily: "'Hanken Grotesk',sans-serif",
        }}
      >
        <section
          className="rs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12,minmax(0,1fr))",
            columnGap: "24px",
            alignItems: "end",
            marginTop: "96px",
          }}
        >
          <div style={{ gridColumn: "1 / span 12" }}>
            <h1
              className="serif rs-fs"
              style={{ fontSize: "120px", "--fs": "120px" } as CSSProperties}
            >
              Every project,
              <br />
              with its status.
            </h1>
          </div>
        </section>

        <nav
          className="rs-flex"
          aria-label="Filter"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "64px",
            paddingTop: "24px",
            borderTop: "1px solid #C8C7C1",
            font: "600 15px/1.3 'Hanken Grotesk',sans-serif",
          }}
        >
          {categories.map((c) => (
            <Link
              key={c.key}
              href={c.key === "all" ? "/projects" : `/projects?cat=${c.key}`}
              aria-current={active === c.key ? "true" : undefined}
              style={active === c.key ? chipActive : chipIdle}
            >
              {c.label} {c.count}
            </Link>
          ))}
        </nav>

        <section
          className="rs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,minmax(0,1fr))",
            gap: "48px 24px",
            marginTop: "56px",
          }}
        >
          {shown.map((p) => (
            <article key={p.slug}>
              <div
                className="tile"
                style={{
                  aspectRatio: "1 / 1",
                  backgroundImage: `url(/images/projects/${p.slug}.jpg)`, backgroundSize: "cover", backgroundPosition: "center",
                }}
              >
                <ol className="stages">
                  {p.stages.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
              <h2 className="title">
                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="status">{p.status}</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
