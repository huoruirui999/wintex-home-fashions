const capabilities = [
  ["01", "Design & Development", "Market-aware concepts, material direction, and coordinated collections developed for U.S. home brands."],
  ["02", "Embroidery & Detail", "Considered stitchwork, tufting, ruffles, and finishing techniques translated into production-ready specifications."],
  ["03", "Rapid Sampling", "A responsive sampling process that helps teams review construction, color, scale, and hand feel with clarity."],
  ["04", "Flexible Production", "Practical production planning for focused programs, seasonal tests, and evolving volume requirements."],
];

const process = [
  ["Discover", "We align on customer, category, price architecture, and timing."],
  ["Develop", "Our team builds the design, material, and construction direction."],
  ["Sample", "Details are refined through focused review and clear feedback."],
  ["Produce", "Approved specifications move into controlled, flexible production."],
];

export default function Home() {
  return (
    <main>
      <div className="topline">Home textile design & manufacturing partner for the U.S. market</div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="WINTEX home">WINTEX<span>HOME FASHIONS</span></a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#development">Design & Development</a>
          <a href="#details">Craft & Detail</a>
        </nav>
        <a className="header-contact" href="#contact">Contact</a>
      </header>

      <section className="hero" id="top">
        <img src="/images/tufted-bedding-room.jpg" alt="Neutral tufted bedding in a warm, refined bedroom" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow light">DESIGNED WITH PURPOSE · MADE WITH CARE</p>
          <h1>Thoughtful home textiles,<br />made to move with your market.</h1>
          <p>Design development, distinctive embroidery, rapid sampling, and flexible production for U.S. home brands and import partners.</p>
          <a className="button light-button" href="#capabilities">Explore our capabilities <span>↗</span></a>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow">WINTEX HOME FASHIONS</p>
        <h2>A focused supply partner for considered collections.</h2>
        <p className="intro-copy">We work with home brands, importers, and wholesalers to turn product direction into well-resolved textile programs. Our approach brings design thinking and manufacturing discipline together—helping teams move from initial idea to approved sample and scalable production.</p>
        <a className="text-link" href="#development">How we work <span>→</span></a>
      </section>

      <section className="collection-grid" aria-label="Product and craft highlights">
        <article className="large-card">
          <img src="/images/embroidered-bedding-room.jpg" alt="Soft embroidered bedding collection" />
          <div><p className="eyebrow light">BEDDING DEVELOPMENT</p><h3>Quiet character,<br />resolved in every layer.</h3></div>
        </article>
        <article className="small-card">
          <img src="/images/pink-bow-bedding.png" alt="Pink bow bedding set with a heart-shaped decorative cushion" />
          <div><p className="eyebrow">DECORATIVE TEXTILES</p><h3>Shape, stitch, and soft structure.</h3></div>
        </article>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="section-heading">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Capabilities built around the way product teams work.</h2>
        </div>
        <div className="capability-list">
          {capabilities.map(([number, title, copy]) => (
            <article key={number}>
              <span>{number}</span><h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-story" id="details">
        <div className="detail-image"><img src="/images/bow-embroidery-detail.jpg" alt="Close view of precise bow embroidery" /></div>
        <div className="detail-copy">
          <p className="eyebrow">CRAFT & DETAIL</p>
          <h2>Small decisions shape the whole product.</h2>
          <p>Stitch density. Thread tone. Edge construction. Scale and placement. We treat these details as part of the design—not as an afterthought—so the finished piece feels intentional from a distance and up close.</p>
          <div className="detail-thumbs">
            <img src="/images/layered-ruffle-detail.jpg" alt="Layered ruffle construction detail" />
            <img src="/images/woven-chenille-colors.jpg" alt="Woven chenille fabric color and texture options" />
          </div>
        </div>
      </section>

      <section className="process" id="development">
        <div className="section-heading compact"><p className="eyebrow">A CLEAR DEVELOPMENT PATH</p><h2>From direction to delivery.</h2></div>
        <div className="process-grid">
          {process.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="market-image">
        <img src="/images/striped-bedding-room.jpg" alt="Green striped bedding in a calm neutral interior" />
        <div><p className="eyebrow light">MARKET-READY PARTNERSHIP</p><h2>Built for clear decisions<br />and dependable progress.</h2></div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">START A CONVERSATION</p>
        <h2>Tell us what you are developing.</h2>
        <p>Share your category, timeline, and product direction. Our team will respond with a practical next step.</p>
        <a className="button dark-button" href="mailto:info@wintexhome.com">Contact WINTEX <span>↗</span></a>
      </section>

      <footer>
        <div className="wordmark footer-mark">WINTEX<span>HOME FASHIONS</span></div>
        <p>Design development · Embroidery · Rapid sampling · Flexible production</p>
        <p>© 2026 WINTEX HOME FASHIONS CO., LTD.</p>
      </footer>
    </main>
  );
}
