import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { certificates } from "../data/profile";
import { assetUrl } from "../utils";

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const AwardIcon = ({ size = 28 }) => (
  <svg {...svgProps} width={size} height={size}>
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const CloseIcon = () => (
  <svg {...svgProps} width={20} height={20}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const btnLight =
  "inline-flex items-center justify-center rounded-full border border-cocoa-800 px-4 py-2 text-sm font-semibold text-cocoa-800 hover:bg-cocoa-800 hover:text-cream transition-colors";
const btnDark =
  "inline-flex items-center justify-center rounded-full bg-cocoa-800 px-4 py-2 text-sm font-semibold text-cream hover:bg-cocoa-600 transition-colors";

/* Pembaca PDF di dalam halaman (modal) */
function Viewer({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const src = assetUrl(cert.file);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-cocoa-900/80 p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <motion.div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-cream shadow-2xl"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h3 className="min-w-0 truncate font-serif text-lg font-semibold text-cocoa-900">
            {cert.title}
          </h3>
          <div className="flex shrink-0 items-center gap-2">
            <a href={src} target="_blank" rel="noreferrer" className={btnLight}>
              Tab baru
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="grid h-9 w-9 place-items-center rounded-full text-cocoa-700 hover:bg-sand transition-colors"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        <iframe title={cert.title} src={src} className="h-full w-full flex-1 bg-white" />

        <p className="border-t border-line px-4 py-2 text-center text-xs text-cocoa-500">
          PDF tidak tampil di perangkat ini? Gunakan tombol "Tab baru" di atas.
        </p>
      </motion.div>
    </motion.div>
  );
}

function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle eyebrow="Pencapaian">Sertifikat</SectionTitle>

        {certificates.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border-2 border-dashed border-line bg-white/70 p-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-gold-600">
              <AwardIcon />
            </div>
            <p className="mt-4 leading-7 text-cocoa-500">
              Sertifikat akan segera ditambahkan di sini.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {certificates.map((cert, i) => (
              <motion.article
                key={cert.file || cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="flex flex-col rounded-3xl border border-line bg-white/70 p-6 transition-shadow hover:shadow-xl hover:shadow-cocoa-900/5"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-gold-600">
                  <AwardIcon />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-cocoa-900 sm:text-xl">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-cocoa-500">
                  {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                </p>

                {cert.file && (
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <button type="button" onClick={() => setActive(cert)} className={btnDark}>
                      Lihat
                    </button>
                    <a href={assetUrl(cert.file)} download className={btnLight}>
                      Unduh
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {active && <Viewer cert={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

export default Certificates;
