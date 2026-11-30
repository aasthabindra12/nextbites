// app/components/NavBar.tsx
import Link from "next/link";

export default function NavBar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand">
          🍳 NextBites
        </Link>
        <nav className="nav-links">
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}