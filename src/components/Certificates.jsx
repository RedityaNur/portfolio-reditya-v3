import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { certificates } from "../data/profile";
import { assetUrl } from "../utils";

function Certificates() {
  return (
    <section id="certificates" className="py-20 md:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle eyebrow="Pencapaian">Sertifikat</SectionTitle>

        {certificates.length === 0 ? (
          <p className="text-center text-cocoa-500">
            Sertifikat akan segera ditambahkan di sini.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <motion.article
                key={cert.file || cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col rounded-3xl border border-line bg-white/70 p-6"
              >
                <h3 className="text-lg font-semibold text-cocoa-900 sm:text-xl">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-cocoa-500">
                  {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                </p>
                {cert.file && (
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={assetUrl(cert.file)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex rounded-full bg-cocoa-800 px-4 py-2 text-sm font-semibold text-cream hover:bg-cocoa-600 transition-colors"
                    >
                      Lihat
                    </a>
                    <a
                      href={assetUrl(cert.file)}
                      download
                      className="inline-flex rounded-full border border-cocoa-800 px-4 py-2 text-sm font-semibold text-cocoa-800 hover:bg-cocoa-800 hover:text-cream transition-colors"
                    >
                      Unduh
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Certificates;