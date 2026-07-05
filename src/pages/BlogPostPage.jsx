import { Link, useParams } from "react-router-dom";
import servicesImage from "../assets/offshorite-services.webp";
import { PageHeader } from "../components/common/PageHeader";
import { blogPosts } from "../data/content";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";
import { NotFoundPage } from "./NotFoundPage";

function BlogBodyBlock({ block }) {
  if (block.type === "heading") {
    const Heading = block.level === 3 ? "h3" : "h2";
    return <Heading>{block.content}</Heading>;
  }

  if (block.type === "list") {
    return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
  }

  return <p>{block.content}</p>;
}

export function BlogPostPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const post = blogPosts.find((item) => item.slug === slug);
  const breadcrumbs = post
    ? [
        { name: t.common.home, path: "/" },
        { name: t.nav.blog, path: "/blog" },
        { name: post.title, path: post.path }
      ]
    : [];

  useSeo({
    title: post ? `${post.title} | ${t.blog.postTitleSuffix}` : t.blog.notFoundTitle,
    description: post?.description || t.blog.notFoundText,
    keywords: post?.keywords?.join(", "),
    path: post?.path || "/404",
    noIndex: !post,
    pageType: post ? "blogPost" : undefined,
    blogPost: post,
    breadcrumbs: post ? breadcrumbs : undefined
  });

  if (!post) return <NotFoundPage />;

  return (
    <>
      <PageHeader title={post.title} text={post.description} eyebrow={post.category} image={servicesImage} breadcrumbs={breadcrumbs} />
      <article className="blog-article">
        <header className="blog-article-header">
          <div className="blog-card-meta">
            <span>{t.blog.published} <time dateTime={post.date}>{post.date}</time></span>
            <span>{post.readingTime}</span>
          </div>
          <p>{post.excerpt}</p>
        </header>
        <div className="blog-article-layout">
          <div className="blog-article-body">
            {post.body.map((block, index) => <BlogBodyBlock key={`${block.type}-${index}`} block={block} />)}
          </div>
          <aside className="blog-article-aside">
            <h2>{t.blog.categories}</h2>
            <span className="blog-card-category">{post.category}</span>
            <h2>{t.blog.tags}</h2>
            <div className="pill-list">
              {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <h2>{t.blog.keywords}</h2>
            <div className="pill-list">
              {post.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}
            </div>
            <Link className="button button-ghost" to="/blog">{t.blog.backToBlog}</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
