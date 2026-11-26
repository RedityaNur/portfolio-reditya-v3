import { useState } from "react";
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

const inputClass =
  "w-full border border-line bg-cream p-3 rounded-xl text-cocoa-900 placeholder:text-cocoa-300 focus:bg-white focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-100 transition";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Tanpa backend: membuka aplikasi email dengan pesan yang sudah terisi.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Pesan dari ${form.name} (portfolio)`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  // Urutan: Email, LinkedIn, Instagram (Instagram paling bawah).
  // GitHub hanya tampil jika URL asli sudah diisi.
  const items = [
    { Icon: MailIcon, text: profile.email, href: `mailto:${profile.email}` },
    { Icon: LinkedinIcon, text: profile.linkedin.label, href: profile.linkedin.url },
    { Icon: InstagramIcon, text: profile.instagram.label, href: profile.instagram.url },
    { Icon: GithubIcon, text: profile.github.label, href: profile.github.url },
  ].filter((item) => item.href.startsWith("mailto:") || hasLink(item.href));

  return (
    <section id="contact" className="py-20 md:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle eyebrow="Kontak">Contact Me</SectionTitle>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14">
          {/* Informasi */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold text-cocoa-900 mb-5">
              Mari Terhubung
            </h3>

            <p className="text-cocoa-500 leading-8 mb-8">
              Terima kasih telah mengunjungi portfolio saya. Jika ingin bekerja sama
              atau memiliki pertanyaan, silakan hubungi saya melalui kontak berikut.
            </p>

            <ul className="space-y-3">
              {items.map((item) => {
                const { Icon, text, href } = item;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-white/70 p-4 hover:border-gold-400 hover:shadow-md hover:shadow-cocoa-900/5 transition"
                    >
                      {/* Kotak ikon: HANYA berisi ikon */}
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600 transition group-hover:bg-cocoa-800 group-hover:text-gold-400">
                        <Icon />
                      </span>
                      {/* Teks: elemen terpisah di sebelah kanan ikon */}
                      <span className="min-w-0 flex-1 break-words text-cocoa-700">{text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Form */}
          <form
            onSubmit={onSubmit}
            className="bg-white/80 p-6 sm:p-8 rounded-3xl border border-line shadow-xl shadow-cocoa-900/5"
          >
            <label className="block mb-5">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Nama</span>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={onChange}
                placeholder="Nama"
                autoComplete="name"
                className={inputClass}
              />
            </label>

            <label className="block mb-5">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Email</span>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={onChange}
                placeholder="Email"
                autoComplete="email"
                className={inputClass}
              />
            </label>

            <label className="block mb-6">
              <span className="block text-sm font-semibold text-cocoa-800 mb-2">Pesan</span>
              <textarea
                name="message"
                required
                rows="5"
                value={form.message}
                onChange={onChange}
                placeholder="Pesan"
                className={inputClass}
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