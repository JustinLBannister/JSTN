import styles from "./page.module.scss";

// Temporary scaffold page. The real homepage (docs/Pages.md, "Home") comes in step 8.
export default function Home() {
  return (
    <main className={styles.scaffold}>
      <p className="label label--muted">Scaffold · step 2 of docs/Build-Order.md</p>
      <h1 className={styles.scaffold__title}>
        Hello, I&rsquo;m Justin<span className={styles.scaffold__stop}>.</span>
      </h1>
    </main>
  );
}
