import type { CSSProperties } from "react";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <div className="show-desk scope-desk">
        <div
          className="page rs-page"
          style={{
            width: "100%",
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
              marginTop: "96px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              className="rs-img"
              src="/images/ahmed.jpg"
              alt="Black and white portrait of Ahmed Messaad"
              width={330}
              height={377}
              style={{
                width: "330px",
                height: "377px",
                objectFit: "cover",
                objectPosition: "50% 30%",
                display: "block",
              }}
            />
          </section>
          <h1
            className="serif rs-nowrap rs-fs"
            style={
              {
                margin: "-6px 0 0",
                fontSize: "176px",
                textAlign: "center",
                whiteSpace: "nowrap",
                "--fs": "176px",
              } as CSSProperties
            }
          >
            Ahmed Messaad
          </h1>
          <section
            className="rs-grid rs-mt"
            style={
              {
                marginTop: "200px",
                display: "grid",
                gridTemplateColumns: "repeat(12,minmax(0,1fr))",
                columnGap: "24px",
                "--mt": "200px",
              } as CSSProperties
            }
          >
            <p
              className="txt"
              style={{
                gridColumn: "4 / span 8",
                margin: "0",
                fontSize: "46px",
                lineHeight: "1.2",
                letterSpacing: "-0.01em",
              }}
            >
              PhD candidate in electronics researching self-supervised learning
              for medical images, with a focus on latent predictive
              architectures such as JEPA and on reinforcement learning for
              clinical decision support.
            </p>
            <p
              style={{
                gridColumn: "4 / span 5",
                margin: "56px 0 0",
                font: "400 18px/1.65 'Hanken Grotesk',sans-serif",
              }}
            >
              I build the systems, test them on held-out data and report what
              fails. Most of the work is medical imaging and computer vision:
              brain tumor classification, blood cell analysis, ICU treatment
              timing and cost prediction. I also build full-stack products with
              Next.js, FastAPI and PostgreSQL.
            </p>
          </section>
          <section
            className="rs-mt"
            style={{ marginTop: "200px", "--mt": "200px" } as CSSProperties}
          >
            <div
              className="rs-flex"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                borderBottom: "1px solid #C8C7C1",
                paddingBottom: "18px",
              }}
            >
              <h2
                className="serif rs-fs"
                style={{ fontSize: "64px", "--fs": "64px" } as CSSProperties}
              >
                Selected work
              </h2>
              <span className="lab">03 of 12</span>
            </div>
            <div
              className="rs-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                gap: "24px",
                marginTop: "48px",
              }}
            >
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 5", backgroundImage: "url(/images/projects/hemavision.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      Detection
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Separation
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Classification
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Review
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/hemavision">HemaVision</Link>
                </h3>
                <p className="status">
                  Portfolio-reported figures. Research prototype, not a
                  validated diagnostic device.
                </p>
              </article>
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 5", backgroundImage: "url(/images/projects/airm-brain-tumor-mri-classification.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      DICOM input
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Preprocessing
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Classification
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Desktop view
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/airm-brain-tumor-mri-classification">
                    AIRM
                  </Link>
                </h3>
                <p className="status">
                  Portfolio-reported figures. Not clinically validated.
                </p>
              </article>
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 5", backgroundImage: "url(/images/projects/medical-treatment-drl.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      State
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Action
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Reward
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Comparison
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/medical-treatment-drl">
                    Medical Treatment DRL
                  </Link>
                </h3>
                <p className="status">
                  Simulation metrics only. Not clinically validated.
                </p>
              </article>
            </div>
          </section>
          <section
            className="rs-grid rs-mt"
            style={
              {
                marginTop: "200px",
                display: "grid",
                gridTemplateColumns: "repeat(12,minmax(0,1fr))",
                columnGap: "24px",
                "--mt": "200px",
              } as CSSProperties
            }
          >
            <h2 className="lab" style={{ gridColumn: "1 / span 3" }}>
              Research
            </h2>
            <p
              className="txt"
              style={{
                gridColumn: "4 / span 8",
                margin: "0",
                fontSize: "34px",
                lineHeight: "1.3",
              }}
            >
              Latent prediction avoids reconstructing acquisition noise such as
              speckle, which pixel reconstruction has to memorize. I am testing
              where that holds beyond echocardiography, and whether
              representations stay stable when the scanner, the acquisition
              protocol or the patient population changes.
            </p>
          </section>
          <section
            className="rs-mt"
            style={{ marginTop: "200px", "--mt": "200px" } as CSSProperties}
          >
            <h2
              className="serif rs-fs"
              style={
                {
                  fontSize: "64px",
                  marginBottom: "40px",
                  "--fs": "64px",
                } as CSSProperties
              }
            >
              Publications
            </h2>
            <div
              className="rs-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(12,minmax(0,1fr))",
                columnGap: "24px",
                borderTop: "1px solid #C8C7C1",
                paddingTop: "32px",
              }}
            >
              <span
                className="serif"
                style={{ gridColumn: "1 / span 2", fontSize: "44px" }}
              >
                2023
              </span>
              <h3
                style={{
                  gridColumn: "3 / span 6",
                  margin: "0",
                  font: "600 24px/1.25 'Hanken Grotesk',sans-serif",
                }}
              >
                Helping System for Brain Disease Diagnosis Using Deep Learning
              </h3>
              <p
                className="status"
                style={{ gridColumn: "9 / span 4", margin: "0" }}
              >
                ICSTEM 2023, Istanbul. Presentation shown on an ISER
                certificate. The paper and its award are not independently
                verified.
              </p>
            </div>
          </section>
          <section
            className="scope-home-about rs-mt"
            style={
              {
                marginTop: "160px",
                borderTop: "1px solid #C8C7C1",
                paddingTop: "48px",
                "--mt": "160px",
              } as CSSProperties
            }
          >
            <div
              className="rs-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(12,minmax(0,1fr))",
                columnGap: "24px",
                alignItems: "start",
              }}
            >
              <h2
                className="serif rs-fs"
                style={{ gridColumn: "1 / span 3", fontSize: "64px", "--fs": "64px" } as CSSProperties}
              >
                About
              </h2>
              <div
                className="txt"
                style={{ gridColumn: "4 / span 5", fontSize: "19px", lineHeight: "1.55" }}
              >
                <p style={{ margin: "0" }}>
                  Based in Sidi Bel Abbes, Algeria, I completed an M.Sc. in
                  Electronics of Embedded Systems at University Mohamed
                  Boudiaf of M'sila in 2023, after a bachelor's degree in
                  Electronics there in 2021.
                </p>
                <p style={{ margin: "1em 0 0" }}>
                  I look beyond headline accuracy: dataset context, evaluation
                  protocol and failure cases matter just as much as a score. One
                  of my experiments produced a negative result, and I keep that
                  work public rather than hiding it.
                </p>
                <p style={{ margin: "1em 0 0" }}>
                  <Link href="/projects/hemavision" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    HemaVision
                  </Link>{" "}
                  was featured on BBC News Arabic's 4Tech program. The feature is
                  linked from the project page and has not been independently
                  checked.
                </p>
              </div>
              <dl className="facts" style={{ gridColumn: "10 / span 3", margin: "0" }}>
                <div>
                  <dt>Experience</dt>
                  <dd>
                    AI Research Engineer, AIRM Medical Technologies, January to
                    December 2024 (CV)
                  </dd>
                  <dd style={{ marginTop: "8px" }}>
                    Computer Vision Engineer, Hemolab Diagnostics, August 2023
                    to June 2024 (CV)
                  </dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>
                    Python, PyTorch, TensorFlow, Keras, Flask, FastAPI, Next.js,
                    PostgreSQL, PyDICOM, SimpleITK, YOLOv8, U-Net, EfficientNet,
                    SHAP, Git and Docker
                  </dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>English, French and Arabic</dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
      <div className="show-phone scope-phone">
        <div
          className="page"
          style={{
            width: "100%",
            background: "#E4E2DD",
            color: "#222220",
            boxSizing: "border-box",
            padding: "28px 24px 0",
            fontFamily: "'Hanken Grotesk',sans-serif",
          }}
        >
          <section
            style={{
              marginTop: "56px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src="/images/ahmed.jpg"
              alt="Black and white portrait of Ahmed Messaad"
              width={250}
              height={283}
              style={{
                width: "250px",
                height: "283px",
                objectFit: "cover",
                objectPosition: "50% 30%",
                display: "block",
              }}
            />
          </section>
          <h1
            className="serif"
            style={{
              margin: "24px 0 0",
              fontSize: "60px",
              textAlign: "center",
            }}
          >
            Ahmed
            <br />
            Messaad
          </h1>
          <section style={{ marginTop: "56px" }}>
            <p
              className="txt"
              style={{ margin: "0", fontSize: "26px", lineHeight: "1.3" }}
            >
              PhD candidate in electronics researching self-supervised learning
              for medical images, with a focus on latent predictive
              architectures such as JEPA and on reinforcement learning for
              clinical decision support.
            </p>
            <p
              style={{
                margin: "28px 0 0",
                font: "400 16px/1.65 'Hanken Grotesk',sans-serif",
              }}
            >
              I build the systems, test them on held-out data and report what
              fails. Most of the work is medical imaging and computer vision. I
              also build full-stack products with Next.js, FastAPI and
              PostgreSQL.
            </p>
          </section>
          <section style={{ marginTop: "72px" }}>
            <div
              style={{
                borderBottom: "1px solid #C8C7C1",
                paddingBottom: "14px",
              }}
            >
              <h2 className="serif" style={{ fontSize: "40px" }}>
                Selected work
              </h2>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                marginTop: "24px",
              }}
            >
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 3", backgroundImage: "url(/images/projects/hemavision.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      Detection
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Separation
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Classification
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Review
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/hemavision">HemaVision</Link>
                </h3>
                <p className="status">
                  Portfolio-reported figures. Research prototype.
                </p>
              </article>
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 3", backgroundImage: "url(/images/projects/airm-brain-tumor-mri-classification.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      DICOM input
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Preprocessing
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Classification
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Desktop view
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/airm-brain-tumor-mri-classification">
                    AIRM
                  </Link>
                </h3>
                <p className="status">
                  Portfolio-reported figures. Not clinically validated.
                </p>
              </article>
              <article>
                <div
                  className="tile"
                  style={{ aspectRatio: "4 / 3", backgroundImage: "url(/images/projects/medical-treatment-drl.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <ol className="stages">
                    <li>
                      <span className="lab">01</span>
                      State
                    </li>
                    <li>
                      <span className="lab">02</span>
                      Action
                    </li>
                    <li>
                      <span className="lab">03</span>
                      Reward
                    </li>
                    <li>
                      <span className="lab">04</span>
                      Comparison
                    </li>
                  </ol>
                </div>
                <h3 className="title">
                  <Link href="/projects/medical-treatment-drl">
                    Medical Treatment DRL
                  </Link>
                </h3>
                <p className="status">
                  Simulation metrics only. Not clinically validated.
                </p>
              </article>
            </div>
            <p style={{ margin: "24px 0 0" }}>
              <Link
                href="/projects"
                style={{
                  font: "600 15px/1.3 'Hanken Grotesk',sans-serif",
                  borderBottom: "1.5px solid #222220",
                  paddingBottom: "3px",
                }}
              >
                All twelve projects
              </Link>
            </p>
          </section>
          <section style={{ marginTop: "72px" }}>
            <h2 className="lab" style={{ margin: "0 0 16px" }}>
              Research
            </h2>
            <p
              className="txt"
              style={{ margin: "0", fontSize: "24px", lineHeight: "1.35" }}
            >
              Latent prediction avoids reconstructing acquisition noise such as
              speckle. I am testing where that holds beyond echocardiography,
              and whether representations stay stable when the scanner or the
              patient population changes.
            </p>
          </section>
          <section style={{ marginTop: "72px" }}>
            <h2
              className="serif"
              style={{ fontSize: "40px", marginBottom: "24px" }}
            >
              Publications
            </h2>
            <div style={{ borderTop: "1px solid #C8C7C1", paddingTop: "20px" }}>
              <p className="serif" style={{ fontSize: "36px" }}>
                2023
              </p>
              <h3
                style={{
                  margin: "10px 0 0",
                  font: "600 19px/1.3 'Hanken Grotesk',sans-serif",
                }}
              >
                Helping System for Brain Disease Diagnosis Using Deep Learning
              </h3>
              <p className="status">
                ICSTEM 2023, Istanbul. Presentation shown on an ISER
                certificate. The paper and its award are not independently
                verified.
              </p>
            </div>
          </section>
          <section
            className="scope-home-about"
            style={{
              marginTop: "72px",
              borderTop: "1px solid #C8C7C1",
              paddingTop: "28px",
            }}
          >
            <h2 className="serif" style={{ fontSize: "40px", margin: "0" }}>
              About
            </h2>
            <div className="txt" style={{ marginTop: "22px", fontSize: "17px", lineHeight: "1.55" }}>
              <p style={{ margin: "0" }}>
                Based in Sidi Bel Abbes, Algeria, I completed an M.Sc. in
                Electronics of Embedded Systems at University Mohamed Boudiaf
                of M'sila in 2023, after a bachelor's degree in Electronics
                there in 2021.
              </p>
              <p style={{ margin: "1em 0 0" }}>
                I look beyond headline accuracy: dataset context, evaluation
                protocol and failure cases matter just as much as a score. One
                of my experiments produced a negative result, and I keep that
                work public rather than hiding it.
              </p>
              <p style={{ margin: "1em 0 0" }}>
                <Link href="/projects/hemavision" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  HemaVision
                </Link>{" "}
                was featured on BBC News Arabic's 4Tech program. The feature is
                linked from the project page and has not been independently
                checked.
              </p>
            </div>
            <dl className="facts" style={{ margin: "32px 0 0" }}>
              <div>
                <dt>Experience</dt>
                <dd>
                  AI Research Engineer, AIRM Medical Technologies, January to
                  December 2024 (CV)
                </dd>
                <dd style={{ marginTop: "8px" }}>
                  Computer Vision Engineer, Hemolab Diagnostics, August 2023
                  to June 2024 (CV)
                </dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>
                  Python, PyTorch, TensorFlow, Keras, Flask, FastAPI, Next.js,
                  PostgreSQL, PyDICOM, SimpleITK, YOLOv8, U-Net, EfficientNet,
                  SHAP, Git and Docker
                </dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>English, French and Arabic</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
