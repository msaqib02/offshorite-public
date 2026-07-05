import { SectionHeader } from "../common/SectionHeader";
import { useLanguage } from "../../context/LanguageContext";

function TestimonialCard({ testimonial, hidden = false }) {
  return (
    <article className="testimonial" aria-hidden={hidden || undefined}>
      <p>"{testimonial.quote}"</p>
      <strong>{testimonial.name}</strong>
      <span>{testimonial.meta}</span>
    </article>
  );
}

export function Testimonials() {
  const { t } = useLanguage();
  const items = t.testimonials;

  return (
    <section className="testimonials">
      <SectionHeader title={t.home.testimonialsTitle} text={t.home.testimonialsText} />
      <div className="testimonial-marquee" aria-label={t.home.testimonialsTitle}>
        <div className="testimonial-track">
          {items.map((testimonial) => (
            <TestimonialCard key={`${testimonial.meta}-${testimonial.name}-a`} testimonial={testimonial} />
          ))}
          {items.map((testimonial) => (
            <TestimonialCard
              key={`${testimonial.meta}-${testimonial.name}-b`}
              testimonial={testimonial}
              hidden
            />
          ))}
        </div>
      </div>
    </section>
  );
}
