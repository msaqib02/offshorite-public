import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import servicesImage from "../assets/offshorite-services.webp";
import { PageHeader } from "../components/common/PageHeader";
import { SectionHeader } from "../components/common/SectionHeader";
import { blogCategories, blogPosts } from "../data/content";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function BlogPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const breadcrumbs = [
    { name: t.common.home, path: "/" },
    { name: t.nav.blog, path: "/blog" }
  ];

  const filteredPosts = useMemo(
    () => (activeCategory === "all" ? blogPosts : blogPosts.filter((post) => post.category === activeCategory)),
    [activeCategory]
  );

  useSeo({
    title: t.blog.seoTitle,
    description: t.blog.seoDescription,
    keywords: t.seo.homeKeywords,
    path: "/blog",
    pageType: "blog",
    breadcrumbs
  });

  return (
    <>
      <PageHeader title={t.blog.title} text={t.blog.intro} eyebrow={t.blog.eyebrow} image={servicesImage} breadcrumbs={breadcrumbs} />
      <section className="blog-index">
        <SectionHeader title={t.blog.latestTitle} text={t.blog.latestText} />
        <div className="blog-category-filter" aria-label={t.blog.categories}>
          <button
            type="button"
            className={activeCategory === "all" ? "is-active" : ""}
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
          >
            {t.blog.allCategories}
          </button>
          {blogCategories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? "is-active" : ""}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        {filteredPosts.length > 0 ? (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <article className="blog-card reveal-on-scroll" key={post.slug}>
                <span className="blog-card-category">{post.category}</span>
                <h2><Link to={post.path}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <div className="blog-card-meta">
                  <time dateTime={post.date}>{post.date}</time>
                  <span>{post.readingTime}</span>
                </div>
                <Link className="text-link" to={post.path}>{t.blog.readArticle}</Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="blog-empty">{t.blog.empty}</p>
        )}
      </section>
    </>
  );
}
