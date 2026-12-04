import "./page.scss";

// Temporary scaffold page. The real homepage (docs/Pages.md, "Home") comes in step 8.
export default function Home() {
  return (
    <main className="jstn-scaffold">
      <p className="jstn-label jstn-label--muted">Scaffold · step 2 of docs/Build-Order.md</p>
      <h1 className="jstn-scaffold__title">
        Hello, I&rsquo;m Justin<span className="jstn-scaffold__stop">.</span>
      </h1>
    </main>
  );
}
