import { getDemoProjects } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function DemoProjects({ service }) {
  const { t, language } = useLanguage();

  return (
    <section className="demo-projects reveal-on-scroll">
      <div className="section-header compact">
        <h2>{t.demoProjects.title}</h2>
        <p>{t.demoProjects.text}</p>
      </div>
      <div className="project-grid">
        {getDemoProjects(service, language).map((project) => (
          <article className="project-card" key={project}>
            <p>{project}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
