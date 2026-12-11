
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Satyam Tomar | Video Editing & Excel Data Services",
  description:
    "Professional video editing and Excel data services for businesses, creators and individuals.",
};

const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="logo">
            SATYAM<span style={{ color: "#9bc84b" }}>.</span>
          </Link>

          <nav>
            {links.map(([href, title]) => (
              <Link key={href} href={href}>
                {title}
              </Link>
            ))}
          </nav>

          <Link href="/contact" className="btn header-cta">
            Let's Talk ↗
          </Link>
        </header>

        <main>{children}</main>

        <footer>
          <div>
            <h2 style={{ color: "#ffffff" }}>SATYAM DIGITAL STUDIO.</h2>
            <p>
              Video Editing | Excel Data Services
            </p>
          </div>

          <p>© {new Date().getFullYear()} Satyam Digital Studio. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
