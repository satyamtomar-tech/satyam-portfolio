import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Satyam Tomar | Video Editor and Excel Data Specialist" };
const links = [["/", "Home"], ["/services", "Services"], ["/work", "Work"], ["/about", "About"], ["/contact", "Contact"]];

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="logo">SATYAM TOMAR.</Link>
          <nav>{links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
        </header>
        <main>{children}</main>
        <footer><b>SATYAM TOMAR.</b><p>Video Editor | Excel Data Specialist</p></footer>
      </body>
    </html>
  );
}
