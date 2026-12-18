const linkClass =
  "rounded text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-soft">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Usman Anyalo Usman</p>
        <ul className="flex gap-6">
          <li>
            <a href="https://github.com/Usmananyalo" className={linkClass}>
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/usman-anyalo-usman-2ba964336"
              className={linkClass}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
