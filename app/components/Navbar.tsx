import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navbar w-nav" role="banner">
      <div className="nav-container w-container">
        <div className="nav-menu-wrapper">
          <Link href="/" className="brand w-nav-brand w--current" aria-label="home">
            <Image src="/assets/original/logo.svg" alt="Athenic Logo" height={48} width={124} />
          </Link>
          <nav role="navigation" className="nav-menu w-nav-menu">
            <div className="nav-button-wrapper">
              <Link href="/get-started" className="primary-button w-button">
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

