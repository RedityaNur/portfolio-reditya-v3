import SectionTitle from "./SectionTitle";
import { profile } from "../data/profile";
import { hasLink } from "../utils";

/* Ikon SVG bawaan sendiri (tanpa react-icons) agar pasti tampil. */
const svgProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const MailIcon = () => (
  <svg {...svgProps}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...svgProps}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GithubIcon = () => (
  <svg {...svgProps}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg {...svgProps}>
    <path d="M16 8v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2l8 4 8-4V8z" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const SendIcon = () => (
  <svg {...svgProps}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const icons = [
  {
    component: MailIcon,
    label: "Email",
    href: `mailto:${profile.email}`,
  },
  {
    component: LinkedinIcon,
    label: "LinkedIn",
    href: profile.linkedin.url,
  },
  {
    component: InstagramIcon,
    label: "Instagram",
    href: profile.instagram.url,
  },
  {
    component: GithubIcon,
    label: "GitHub",
    href: profile.github.url,
  },
].filter((item) => item.href.startsWith("mailto:") || hasLink(item.href));

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle eyebrow="Kontak">Contact Me</SectionTitle>

        {/* Ikontak horizontal - hanya ikon, tanpa teks */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 mb-8">
          {icons.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="flex items-center justify-center p-1 cursor-pointer"
            >
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold-100 transition-all duration-150 hover:bg-cocoa-800 hover:text-gold-400 hover:translate-y-1 hover:scale-115 active:scale-95 focus-visible:bg-cocoa-800 focus-visible:text-gold-400 focus-visible:translate-y-1 focus-visible:scale-115 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
              >
                {item.component()}
              </span>
            </a>
          ))}
        </div>

        {/* Form kontak - tetap dijaga agar tidakubah bagian lain halaman */}
        <div className="bg-white/80 p-6 sm:p-8 rounded-3xl border border-line shadow-xl shadow-cocoa-900/5">
          <h3 className="text-2xl sm:text-3xl font-semibold text-cocoa-900 mb-5">Hubungi Saya</h3>

          <form>
            <label className="block mb-5">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Nama</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Nama"
                autoComplete="name"
                className="w-full border border-line bg-cream p-3 rounded-xl text-cocoa-900 placeholder:text-cocoa-300 focus:bg-white focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-100 transition"
              />
            </label>

            <label className="block mb-5">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Email</span>
              <input
                type="email"
                name="email"
                required
                placeholder="Email"
                autoComplete="email"
                className="w-full border border-line bg-cream p-3 rounded-xl text-cocoa-900 placeholder:text-cocoa-300 focus:bg-white focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-100 transition"
              />
            </label>

            <label className="block mb-6">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Pesan</span>
              <textarea
                name="message"
                required
                rows="5"
                placeholder="Pesan"
                className="w-full border border-line bg-cream p-3 rounded-xl text-cocoa-900 placeholder:text-cocoa-300 focus:bg-white focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-100 transition"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-cocoa-800 py-3.5 font-semibold text-cream hover:bg-cocoa-600 transition"
            >
              <SendIcon />
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;