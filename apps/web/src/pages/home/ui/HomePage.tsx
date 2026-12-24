export function HomePage() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="KARVON, início">
          <span className="brand-mark" aria-hidden="true">
            k
          </span>
          KARVON
        </a>
        <span className="environment">Ambiente de desenvolvimento</span>
      </header>

      <section className="content" aria-labelledby="welcome-heading">
        <p className="eyebrow">Fundação da plataforma</p>
        <h1 id="welcome-heading">
          Uma base sólida para <span>crescer.</span>
        </h1>
        <p className="description">
          O workspace empresarial está preparado. Os módulos do CRM serão
          construídos em etapas, seguindo os fluxos e as regras do produto.
        </p>
        <p className="foundation">
          <span className="foundation-indicator" aria-hidden="true" />
          Ambiente inicial configurado
        </p>
      </section>

      <footer className="footer">
        <span>Produto KARVON CRM</span>
        <span className="stack">Go · PostgreSQL · React · TypeScript</span>
      </footer>
    </main>
  )
}
