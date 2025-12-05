import Link from "next/link";
import styles from "./page.module.css";

const posts = [
  {
    title: "Evolving Design Tokens with Themes",
    category: "Design System",
    date: "Nov 02, 2025",
    summary:
      "How I structure multi-theme tokens and automate updates across Stitches, CSS vars, and Tailwind.",
  },
  {
    title: "Performance Budgets for Marketing Sites",
    category: "Performance",
    date: "Oct 17, 2025",
    summary:
      "Setting telemetry-driven budgets, measuring Lighthouse, and keeping CI checks honest.",
  },
  {
    title: "The Joy of Component Libraries",
    category: "Engineering",
    date: "Sep 29, 2025",
    summary:
      "My process for shipping reusable components with Storybook stories and Playground demos.",
  },
];

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.subtle}>Isaac · Frontend Notes</p>
          <h1>Long-form thinking from the edge of pixels and performance.</h1>
          <p>
            I document what I learn while building complex interfaces: tooling
            choices, animation tricks, and collaboration patterns that keep cross-functional
            teams aligned.
          </p>
          <Link className={styles.cta} href="/">
            Back to home
          </Link>
        </section>
        <section className={styles.listing}>
          {posts.map((post) => (
            <article key={post.title} className={styles.postCard}>
              <div className={styles.metaRow}>
                <span className={styles.category}>{post.category}</span>
                <span className={styles.date}>{post.date}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <Link className={styles.readLink} href="#">
                Continue reading →
              </Link>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
