import Link from "next/link";
import { PROFILE } from "@/content";

export default function Navbar() {
  return (
    <header className="nav">
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap nav-row">
        <Link href="/" className="nav-name">{PROFILE.name}</Link>
        <nav aria-label="Sections" className="nav-links">
          <Link href="/#work">Work</Link>
          <Link href="/#record">Track record</Link>
          <Link href="/#process">How I work</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
