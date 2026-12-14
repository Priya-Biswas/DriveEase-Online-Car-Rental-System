import { Link } from "react-router-dom";
import Brand from "./Brand";

const resources = [
  ["/help", "Help Center"],
  ["/resources/terms", "Terms"],
  ["/resources/privacy", "Privacy"],
  ["/resources/cookies", "Cookies"],
];

export default function Footer() {
  return (
    <footer className="mt-8 px-4 pb-6 md:px-8 lg:px-12">
      <div className="flex flex-wrap items-start justify-between gap-5 border-t border-borderColor pt-4">
        <div>
          <Brand />
          <p className="mt-2 text-sm text-gray-600">© {new Date().getFullYear()} DriveEase</p>
        </div>
        <nav aria-label="Resources" className="ml-auto text-right text-primary">
          <h2 className="mb-1 text-base font-semibold">Resources</h2>
          <div className="flex flex-wrap justify-end gap-x-5 gap-y-2 text-sm">
            {resources.map(([path, label]) => (
              <Link key={path} to={path} className="hover:underline">{label}</Link>
            ))}
          </div>
        </nav>
      </div>
    </footer>
  );
}
