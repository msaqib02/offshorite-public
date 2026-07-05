import { SectionHeader } from "../common/SectionHeader";
import { useLanguage } from "../../context/LanguageContext";

export function RecentProjects() {
  const { t } = useLanguage();

  return (
    <section className="recent-projects reveal-on-scroll">
      <SectionHeader title={t.home.recentProjectsTitle} text={t.home.recentProjectsText} />
      <div className="project-grid">
        {t.projects.map((project) => (
          <article className="project-card" key={project.title}>
            <span>{project.type}</span>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
