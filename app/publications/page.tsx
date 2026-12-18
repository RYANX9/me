import type { CSSProperties } from "react";
import OpenCertificate from "@/components/OpenCertificate";
export const metadata = {
  title: "Publications, Ahmed Messaad",
  description:
    "One presentation at ICSTEM 2023 in Istanbul, shown on an ISER certificate. The award and the paper are not verified.",
};

export default function PublicationsPage() {
  return (
    <div className="scope-pub">
      <div
        className="page rs-page"
        style={{
          width: "100%",
          minHeight: "1500px",
          background: "#E4E2DD",
          color: "#222220",
          boxSizing: "border-box",
          padding: "48px 56px 0",
          fontFamily: "'Hanken Grotesk',sans-serif",
        }}
      >
        <section
          className="rs-flex"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: "96px",
          }}
        >
          <h1
            className="serif rs-fs"
            style={{ fontSize: "176px", "--fs": "176px" } as CSSProperties}
          >
            Publications
          </h1>
        </section>
        <article
          className="rs-grid rs-mt"
          style={
            {
              display: "grid",
              gridTemplateColumns: "repeat(12,minmax(0,1fr))",
              columnGap: "24px",
              marginTop: "120px",
              borderTop: "1px solid #C8C7C1",
              paddingTop: "48px",
              "--mt": "120px",
            } as CSSProperties
          }
        >
          <p
            className="serif rs-fs"
            style={
              {
                gridColumn: "1 / span 4",
                fontSize: "150px",
                lineHeight: ".85",
                "--fs": "150px",
              } as CSSProperties
            }
          >
            2023
          </p>
          <div style={{ gridColumn: "5 / span 8" }}>
            <h2
              className="txt"
              style={{
                margin: "0",
                fontSize: "52px",
                lineHeight: "1.1",
                letterSpacing: "-0.02em",
              }}
            >
              Helping System for Brain Disease Diagnosis Using Deep Learning
            </h2>
            <dl
              className="facts rs-grid"
              style={{
                margin: "48px 0 0",
                display: "grid",
                gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                columnGap: "32px",
              }}
            >
              <div style={{ gridColumn: "1 / span 2" }}>
                <dt>Event</dt>
                <dd>
                  International Conference on Science, Technology, Engineering
                  and Management (ICSTEM 2023), Istanbul, Turkey
                </dd>
              </div>
              <div>
                <dt>Dates</dt>
                <dd>3 to 7 December 2023, as printed on the certificate</dd>
              </div>
              <div>
                <dt>Paper ID</dt>
                <dd>IS-STEMISTAN-061223-17466</dd>
              </div>
              <div>
                <dt>Issuer</dt>
                <dd>
                  International Society for Engineers and Researchers (ISER)
                </dd>
              </div>
              <div>
                <dt>Presentation</dt>
                <dd>Shown on the ISER certificate.</dd>
              </div>
              <div style={{ gridColumn: "1 / span 2" }}>
                <dt>Award</dt>
                <dd>
                  Named two ways in my sources: Best Presentation Award, and
                  Outstanding Research Presentation Award. Not on the
                  certificate. Not independently verified.
                </dd>
              </div>
              <div style={{ gridColumn: "1 / span 2" }}>
                <dt>Paper</dt>
                <dd>
                  Content and proceedings are not in the record for this site.
                  Not independently verified.
                </dd>
              </div>
            </dl>
            <OpenCertificate className="btn" style={{ marginTop: "44px" }} />
          </div>
        </article>
        <div style={{ height: "120px" }}></div>
      </div>
    </div>
  );
}
