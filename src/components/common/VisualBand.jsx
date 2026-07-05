export function VisualBand({ image, imageAlt, eyebrow, title, text, compact = false }) {
  return (
    <section className={compact ? "visual-band compact reveal-on-scroll" : "visual-band reveal-on-scroll"}>
      <div className="visual-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <figure className="parallax-card">
        <img src={image} alt={imageAlt || title} loading="lazy" />
      </figure>
    </section>
  );
}
