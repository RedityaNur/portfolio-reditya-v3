import { Link } from "react-scroll";
import { navItems, profile } from "../data/profile";

function Footer() {
  return (
    <footer className="bg-cocoa-900 text-cream/70 pt-8 pb-8 px-5 text-center">
      <h2 className="font-serif text-3xl font-semibold text-cream">
        {profile.name}
        <span className="text-gold-400">.</span>
      </h2>
      <p className="mt-2 text-sm">UI/UX Designer & Web Designer</p>

      <nav aria-label="Navigasi footer" className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.id}
            smooth
            duration={500}
            offset={-80}
            className="cursor-pointer hover:text-gold-400 transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <p className="mt-6 pt-4 border-t border-cocoa-700 text-xs">
        © {new Date().getFullYear()} {profile.fullName}. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
