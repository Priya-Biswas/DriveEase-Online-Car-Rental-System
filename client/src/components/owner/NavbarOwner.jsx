import { Link } from "react-router-dom";
import Brand from "../Brand";
import ThemeToggle from "../ThemeToggle";

export default function NavbarOwner() {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-borderColor bg-surface px-4 py-3 md:px-10">
      <Brand to="/owner" />
      <div className="flex items-center gap-2">
        <Link to="/" className="icon-action" aria-label="Back to Home" title="Back to Home">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10" />
          </svg>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
