import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* background layers */}
      <div className="hero-bg" aria-hidden="true"></div>
      <div className="hero-tint" aria-hidden="true"></div>
      <div className="hero-vignette" aria-hidden="true"></div>

      {/* content */}
      <div className="hero-content">
        <h1 className="hero-title">STRANGER PORTFOLIO</h1>
        <p className="hero-tagline">Enter the Upside Down…</p>
        <div className="scroll-hint">↓ Explore</div>
      </div>
    </section>
  );
}
