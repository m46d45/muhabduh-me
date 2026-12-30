import { Link } from "@tanstack/react-router";
import { VisitorCounter } from "@/components/portfolio/visitor-counter";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer lang="en" className="section-pad border-t border-border bg-bg-deep/50 py-10">
      <div className="container-narrow flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm italic text-muted">
            Don't be afraid to care.
          </p>
          <p className="mt-1 text-sm text-subtle">
            © {year} Muhamad Abduh ·{" "}
            <a href="https://muhabduh.id" className="hover:text-accent">
              muhabduh.id
            </a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <VisitorCounter />
          <Link
            to="/blog"
            className="text-muted transition-colors hover:text-accent"
          >
            Blog
          </Link>
          <Link
            to="/riset-2027-2029"
            className="text-muted transition-colors hover:text-accent"
          >
            Research 2027–2029
          </Link>
          <Link
            to="/cv"
            className="text-muted transition-colors hover:text-accent"
          >
            CV
          </Link>
          <a
            href="https://www.itb.ac.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            itb.ac.id
          </a>
          <a
            href="https://iamkri.id"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-accent"
          >
            iamkri.id
          </a>
          <a
            href="/#top"
            className="text-muted transition-colors hover:text-accent"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
