import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/ourteam", label: "Our Team" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/ourbusiness", label: "Our Business" },
  // { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#073b5b] px-10 py-14 text-white sm:px-16 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start">
        <img
          className="h-auto w-40"
          src="https://images.squarespace-cdn.com/content/v1/638f8c4baf13c20976b65a2e/1667270844313-WP4BHNXXCVBI24EUC9XL/logo_footer.png"
          alt="Pshiva"
        />

        <div className="space-y-8 text-lg font-semibold">
          <div className="space-y-2">
            <p>
              101 Eagle's Pointe Parkway &bull; Suite B Stockbridge, GA 30281
            </p>
            <p>P. 678.782.7444 &bull; F. 678.782.7438</p>
          </div>

          <nav className="flex flex-wrap gap-x-1 gap-y-2" aria-label="Footer">
            {footerLinks.map((link, index) => (
              <span key={link.href}>
                <Link className="underline underline-offset-2" href={link.href}>
                  {link.label}
                </Link>
                {index < footerLinks.length - 1 ? " | " : ""}
              </span>
            ))}
          </nav>

          {/* <p>
            Made by{" "}
            <a
              className="underline underline-offset-2"
              href="https://www.myriann.com"
            >
              Myriann
            </a>
          </p> */}
        </div>
      </div>
    </footer>
  );
}
