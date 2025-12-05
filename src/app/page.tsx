import Link from "next/link";
import Link from "next/link";
import styles from "./page.module.css";

const blogPosts = [
  {
    title: "Design Systems for Scalable Frontend",
    summary:
      "How I organize design tokens, shared components, and documentation for every new project.",
    date: "Nov 12, 2025",
    slug: "design-systems",
  },
  {
    title: "Animating with Purpose",
    summary: "Motion techniques that feel smooth without sacrificing accessibility.",
    date: "Oct 27, 2025",
    slug: "animating-with-purpose",
  },
  {
    title: "Building with the Latest CSS",
    summary: "Utility-first, container queries, and when I still reach for hand-written styles.",
    date: "Oct 03, 2025",
    slug: "modern-css",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.subtle}>Isaac · Frontend Developer</p>
          <h1>
            Crafting performant, accessible interfaces and writing about the process.
          </h1>
          <p>
            I help product teams turn bold ideas into polished interfaces. My stack
            includes Next.js, TypeScript, Bun, and a pinch of custom tooling
            to keep builds fast and iterations fluid.
          </p>
          <div className={styles.ctas}>
            <Link className={styles.primary} href="#portfolio">
              View Case Studies
            </Link>
            <Link className={styles.secondary} href="#blog">
              Read the Blog
            </Link>
          </div>
        </section>

        <section id="blog" className={styles.blogSection}>
          <header>
            <p className={styles.subtle}>Writing</p>
            <h2>Frontend Notes</h2>
          </header>
          <div className={styles.postGrid}>
            {blogPosts.map((post) => (
              <article key={post.slug} className={styles.postCard}>
                <p className={styles.postDate}>{post.date}</p>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
                <Link className={styles.postLink} href={`/blog/${post.slug}`}>
                  Read story
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

