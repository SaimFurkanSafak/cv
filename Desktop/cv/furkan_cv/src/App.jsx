import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Background from "./components/ui/Background";
import CardNav from "./components/ui/CardNav";
import PortfolioCard from "./components/ui/PortfolioCard";
import "./App.css";

function App() {
  return (
    <>
      <div className="background">
        <div style={{ width: "1080px", height: "1080px", position: "relative" }}>
          <Background
  enabledWaves={["top", "middle", "bottom"]}
  lineCount={8}
  lineDistance={8}
  bendRadius={8}
  bendStrength={-2}
  interactive
  parallax={true}
  animationSpeed={1}
  linesGradient={["#7C3AED", "#34048f", "#106b79"]}
/>
        </div>
      </div>

      <Container fluid>
        <Row>
          <Col md={2} />

          <Col md={8}>
            <CardNav />

            <PortfolioCard>

              {/* ── 1. Profil Başlığı — tam genişlik ── */}
              <Row className="mb-4">
                <Col md={12}>
                  <div className="profile-header">
                    <h2 style={{ fontSize: "72px", marginBottom: "0.5rem" }}>
                      Saim Furkan Şafak
                    </h2>
                    <p style={{ color: "white", fontSize: "28px", margin: "4px 0 0" }}>
                      Mobile Developer
                    </p>
                  </div>
                </Col>
              </Row>

              {/* ── 2. Education ── */}
              <Row className="section-row">
                <Col md={6}>
                  <div className="inner-card">
                    <h4 style={{ color: "white", fontSize: "42px", fontWeight: "bold" }}>EDUCATION</h4>
                    <p style={{ color: "white", fontSize: "28px" }}>Hacettepe Üniversitesi</p>
                    <p style={{ color: "white", fontSize: "28px" }}>Bilgisayar Mühendisliği</p>
                    <span style={{ color: "white", fontSize: "24px" }}>2023 – 2028 expected</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="inner-card" >
                  <h4 style={{ color: "white", fontSize: "36px", fontWeight: "bold" }}>GPA: 3.64/4.0</h4>
                  <h4 style={{ color: "white", fontSize: "36px", fontWeight: "normal" }}>CORE COURSES</h4>
                  <p style={{ color: "white", fontSize: "28px" }}> Data Structures & Algorithms, OOP, Computer Architecture</p>

                  </div>
                </Col>
              </Row>

              {/* ── 3. Nar Mobile ── */}
              <Row className="section-row">
                <Col md={6}>
                  <div className="inner-card">
                    <h4 style={{ color: "white", fontSize: "42px", fontWeight: "bold" }}>NAR</h4>
                    <p style={{ color: "white", fontSize: "28px" }}>Mobile Developer Team Leader</p>
                    <span style={{ color: "white", fontSize: "24px" }}>2025 – Present</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="inner-card" >
                    <p style={{ color: "white", fontSize: "28px" }}> Managed and led a 6-person mobile development team, coordinating technical workflows and project mile-
stones.</p>

                  </div>
                </Col>
              </Row>

              {/* ── 4. Projects ── */}
              <Row className="section-row">
                <Col md={6}>
                  <div className="inner-card">
                    <h4 style={{ color: "white", fontSize: "42px", fontWeight: "bold" }}>PROJECTS</h4>
                    <p style={{ color: "white", fontSize: "28px" }}>Developed multiple small-scale projects to practice core computer science concepts</p>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="inner-card" >
                    <p style={{ color: "white", fontSize: "28px" }}>Projects include: Akbank Case Marathon App (Flutter), Text Analyzer (Python NLP), University Library Management System (Java), University Student
Management System (Java), Rail Marshal System (C++).
All projects can be found on my GitHub: github.com/SaimFurkanSafak</p>
                  </div>
                </Col>
              </Row>

              {/* ── 5. Internship ── */}
              <Row className="section-row">
                <Col md={6}>
                  <div className="inner-card">
                    <h4 style={{ color: "white", fontSize: "42px", fontWeight: "bold" }}>INTERNSHIP</h4>
                    <p style={{ color: "white", fontSize: "28px" }}>KAM INOVASYON</p>
                    <span style={{ color: "white", fontSize: "24px" }}>Summer 2026</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="inner-card" >
                    <p style={{ color: "white", fontSize: "28px" }}>Developed JavaScript-based web applications and collaborated with cross-functional teams to deliver high-quality software solutions.</p>
                  </div>
                </Col>
              </Row>

              <Row className="section-row">
  <Col md={6}>
    <div className="inner-card">
      <h4 style={{ color: "white", fontSize: "42px", fontWeight: "bold" }}>
        İLETİŞİM
      </h4>
    </div>
  </Col>

  <Col md={6}>
    <div className="inner-card">
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=saimfurkansafak@gmail.com"
        style={{
          color: "white",
          fontSize: "28px",
          textDecoration: "none",
        }}
      >
        saimfurkansafak@gmail.com
      </a>

      <a
  href="tel:+905378583866"
  style={{
    color: "white",
    fontSize: "28px",
    textDecoration: "none",
  }}
>
  +90 537 858 3866
</a>
    </div>
  </Col>
</Row>

            </PortfolioCard>
          </Col>

          <Col md={2} />
        </Row>
      </Container>
    </>
  );
}

export default App;