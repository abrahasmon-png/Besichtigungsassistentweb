import React from "react";

export default function App() {
  const styles = {
    container: { fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif", color: "#111827", lineHeight: 1.6 },
    max: { maxWidth: 1100, margin: "0 auto", padding: "0 16px" },
    nav: { position: "sticky", top: 0, background: "rgba(255,255,255,0.8)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e5e7eb" },
    navWrap: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0" },
    brand: { fontWeight: 600 },
    linkRow: { display: "flex", gap: 20, fontSize: 14 },
    btn: { display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 10, border: "1px solid #111827", background: "#111827", color: "#fff", textDecoration: "none" },
    btnGhost: { display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 10, border: "1px solid #e5e7eb", background: "#fff", color: "#111827", textDecoration: "none" },
    hero: { padding: "64px 0" },
    h1: { fontSize: 38, fontWeight: 800, lineHeight: 1.2 },
    pLead: { marginTop: 12, color: "#4b5563", fontSize: 18 },
    grid2: { display: "grid", gridTemplateColumns: "1fr", gap: 24 },
    imgWrap: { borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,.08)", overflow: "hidden", border: "1px solid #e5e7eb" },
    img: { width: "100%", height: "auto", display: "block" },
    strip: { background: "#f9fafb", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb", padding: "14px 0", textAlign: "center", color: "#6b7280", fontSize: 14 },
    h2: { fontSize: 28, fontWeight: 800 },
    cardGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginTop: 24 },
    card: { border: "1px solid #e5e7eb", borderRadius: 14, padding: 16, background: "#fff" },
    muted: { color: "#4b5563" },
    section: { padding: "56px 0" },
    step: { display: "flex", gap: 12, alignItems: "center", marginBottom: 8 },
    badge: { width: 40, height: 40, borderRadius: 999, background: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
    price: { fontSize: 28, fontWeight: 800 },
    footer: { background: "#f9fafb", borderTop: "1px solid #e5e7eb", padding: "24px 0", fontSize: 14, color: "#6b7280" },
    contactRow: { display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }
  };

  return (
    <div style={styles.container}>
      {/* NAV */}
      <header style={styles.nav}>
        <div style={{...styles.max, ...styles.navWrap}}>
          <div style={styles.brand}>Besichtigungsassistenz · Smon Abraha</div>
          <nav className="navlinks" style={styles.linkRow}>
            <a href="#leistungen">Leistungen</a>
            <a href="#ablauf">Ablauf</a>
            <a href="#preise">Preise</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
          <a href="#kontakt" style={styles.btn}>Termin anfragen</a>
        </div>
      </header>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.max}>
          <div style={{...styles.grid2, gridTemplateColumns: "1.2fr .8fr"}}>
            <div>
              <h1 style={styles.h1}>
                Professionelle Besichtigungsassistenz für Makler, Hausverwaltungen & Bauträger
              </h1>
              <p style={styles.pLead}>
                Ich übernehme Besichtigungen, Koordination und Interessenten-Qualifizierung – flexibel, zuverlässig und repräsentativ. So gewinnen Sie Zeit für Akquise & Abschluss.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
                <a href="#kontakt" style={styles.btn}>Jetzt Termin anfragen →</a>
                <a href="https://wa.me/4915758503879" target="_blank" rel="noreferrer" style={styles.btnGhost}>WhatsApp öffnen</a>
              </div>
              <div style={{ display: "flex", gap: 24, marginTop: 16, color: "#6b7280", fontSize: 14 }}>
                <div>✔ Haftpflichtversichert</div>
                <div>✔ Kurzfristig verfügbar</div>
                <div>✔ Team / Freelancer möglich</div>
              </div>
            </div>
            <div>
              <div style={styles.imgWrap}>
                <img
                  style={styles.img}
                  src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?q=80&w=1600&auto=format&fit=crop"
                  alt="Wohnungsbesichtigung"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={styles.strip}>Aktiv im Raum Mannheim · Rhein-Neckar · Heidelberg · Ludwigshafen</div>

      {/* LEISTUNGEN */}
      <section id="leistungen" style={styles.section}>
        <div style={styles.max}>
          <h2 style={styles.h2}>Leistungen</h2>
          <p style={styles.muted}>Modular buchbar – genau so viel Unterstützung, wie Sie benötigen.</p>
          <div style={styles.cardGrid}>
            <div style={styles.card}>
              <h3>Besichtigungen durchführen</h3>
              <ul className="muted">
                <li>• Einzel- & Gruppenbesichtigungen</li>
                <li>• Vor-Ort-Präsentation & Schlüsselmanagement</li>
                <li>• Kurzprotokoll & Feedback</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3>Interessenten-Qualifizierung</h3>
              <ul>
                <li>• Vorauswahl & Terminmanagement</li>
                <li>• Unterlagen-Check (Selbstauskunft, Bonitätsnachweis)</li>
                <li>• DSGVO-konforme Dokumentation</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3>Zusatzservices</h3>
              <ul>
                <li>• Open-House-Events</li>
                <li>• Foto-/Exposé-Optimierung</li>
                <li>• Team-Einsatz mit Freelancern</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ABLAUF */}
      <section id="ablauf" style={{...styles.section, background: "#f9fafb", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb"}}>
        <div style={styles.max}>
          <h2 style={styles.h2}>So arbeiten wir zusammen</h2>
          <div style={{...styles.cardGrid, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))"}}>
            {[
              {step: "1", title: "Kennenlernen", text: "Kurzes Gespräch (15–20 Min.) zu Bedarf, Regionen & Objekten."},
              {step: "2", title: "Probetermin", text: "Einmaliger Test: Ich übernehme eine Besichtigung, Sie prüfen Qualität & Ablauf."},
              {step: "3", title: "Start", text: "Flexible Zusammenarbeit auf Stundenbasis – optional mit Provisionsbeteiligung."}
            ].map((s) => (
              <div key={s.step} style={styles.card}>
                <div style={styles.step}>
                  <div style={styles.badge}>{s.step}</div>
                  <h3 style={{ margin: 0 }}>{s.title}</h3>
                </div>
                <p style={styles.muted}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREISE */}
      <section id="preise" style={styles.section}>
        <div style={styles.max}>
          <h2 style={styles.h2}>Preise & Modelle</h2>
          <p style={styles.muted}>Transparent, fair und leistungsorientiert.</p>
          <div style={styles.cardGrid}>
            <div style={styles.card}>
              <h3>Stundenbasis</h3>
              <p style={styles.price}>25–30 € <span style={{ fontSize: 14, fontWeight: 400, color: "#6b7280" }}>/ Std.</span></p>
              <ul>
                <li>• Flexible Buchung ab 3 Std./Termin</li>
                <li>• Kurzprotokoll inklusive</li>
                <li>• Abrechnung monatlich</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3>Leistungsbonus</h3>
              <p style={styles.price}>10 % <span style={{ fontSize: 14, fontWeight: 400, color: "#6b7280" }}>der Courtage</span></p>
              <ul>
                <li>• Bei direkter Beteiligung (z. B. Besichtigung)</li>
                <li>• Nur im Erfolgsfall</li>
                <li>• Vertragliche Vereinbarung nötig</li>
              </ul>
            </div>
            <div style={styles.card}>
              <h3>Team-Einsatz</h3>
              <p style={styles.price}>auf Anfrage</p>
              <ul>
                <li>• Freelancer-Unterstützung</li>
                <li>• Kapazität für Open-House</li>
                <li>• Einheitliches Auftreten</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{...styles.section, background: "#f9fafb", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb"}}>
        <div style={styles.max}>
          <h2 style={styles.h2}>Was Partner sagen</h2>
          <div style={styles.cardGrid}>
            {[
              "Zuverlässig und freundlich – unsere Besichtigungen laufen spürbar effizienter.",
              "Professioneller Auftritt, sehr gutes Feedback von Interessenten.",
              "Flexibel auch kurzfristig – klare Empfehlung!"
            ].map((q, i) => (
              <div key={i} style={styles.card}>
                <p style={{ fontStyle: "italic" }}>&ldquo;{q}&rdquo;</p>
                <p style={{ color: "#6b7280", fontSize: 14, marginTop: 8 }}>— Referenzpartner (Name auf Anfrage)</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" style={styles.section}>
        <div style={{...styles.max, display: "grid", gap: 24, gridTemplateColumns: "1fr 1fr"}}>
          <div>
            <h2 style={styles.h2}>Kontakt aufnehmen</h2>
            <p style={styles.muted}>Lassen Sie uns Ihren Bedarf besprechen. Ich antworte in der Regel innerhalb eines Werktags.</p>
            <div style={styles.contactRow}>
              <div>📞 0157 58503879</div>
              <div>✉️ <a href="mailto:abraha.smon@gmail.com">abraha.smon@gmail.com</a></div>
              <div>📍 Mannheim & Umgebung</div>
              <div><a href="https://wa.me/4915758503879" target="_blank" rel="noreferrer" style={styles.btnGhost}>WhatsApp öffnen</a></div>
            </div>
          </div>
          <div style={styles.card}>
            <h3>Terminanfrage</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: "grid", gap: 12 }}>
                <div>
                  <label style={{ fontSize: 14 }}>Name</label>
                  <input style={{ marginTop: 6, width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e5e7eb" }} placeholder="Ihr Name" />
                </div>
                <div>
                  <label style={{ fontSize: 14 }}>E-Mail</label>
                  <input type="email" style={{ marginTop: 6, width: "100%", padding: 12, borderRadius: 10, border: "1px solid #e5e7eb" }} placeholder="ihre@mail.de" />
                </div>
                <div>
                  <label style={{ fontSize: 14 }}>Nachricht</label>
                  <textarea style={{ marginTop: 6, width: "100%", minHeight: 120, padding: 12, borderRadius: 10, border: "1px solid #e5e7eb" }} placeholder="Wobei darf ich Sie unterstützen?" />
                </div>
                <button type="submit" style={styles.btn}>Absenden →</button>
                <p style={{ color: "#6b7280", fontSize: 12 }}>Mit dem Absenden stimmen Sie der Kontaktaufnahme per E-Mail/Telefon zu.</p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{...styles.max, display: "flex", gap: 12, justifyContent: "space-between", flexWrap: "wrap"}}>
          <p>© {new Date().getFullYear()} Besichtigungsassistenz Smon Abraha. Alle Rechte vorbehalten.</p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#" style={{ color: "#111827" }}>Impressum</a>
            <a href="#" style={{ color: "#111827" }}>Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
