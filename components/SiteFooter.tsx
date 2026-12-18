import Link from "next/link";
import CopyButton from "@/components/CopyButton";

const EMAIL = "ahmed.messaad@outlook.com";

/** The one footer for every page. */
export default function SiteFooter() {
  return (
    <footer className="sf">
      <div className="sf-in">
        <a className="sf-mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <nav className="sf-links" aria-label="Footer">
          <Link href="/projects">Projects</Link>
          <Link href="/publications">Publications</Link>
          <a href="https://github.com/RYANX9">GitHub</a>
          <a href="https://linkedin.com/in/ahmedmessaad">LinkedIn</a>
          <a href="https://kaggle.com/ahmedmessaad">Kaggle</a>
        </nav>
        <div className="sf-bar">
          <span>© 2026 Ahmed Messaad, Algeria</span>
          <CopyButton className="sf-btn" />
        </div>
      </div>
    </footer>
  );
}
