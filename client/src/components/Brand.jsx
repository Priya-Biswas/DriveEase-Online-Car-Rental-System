import { Link } from "react-router-dom";

export default function Brand({ to = "/" }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 text-xl font-bold leading-none text-primary">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor">
        <path d="M3 3h12a13 13 0 0 1 0 26H9c3-6 8-11 15-15-9 2-16 6-21 12V3Z" />
      </svg>
      DriveEase
    </Link>
  );
}
