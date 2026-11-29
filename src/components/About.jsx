import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { FaGraduationCap, FaBriefcase, FaUsers, FaMapMarkerAlt } from "react-icons/fa";
import { aboutCards } from "../data/profile";

const icons = {
  Pendidikan: FaGraduationCap,
  Pengalaman: FaBriefcase,
  Organisasi: FaUsers,
  Domisili: FaMapMarkerAlt,
};

function About() {
  return (
    <section id="about" className="bg-sand/40 pt-24 sm:pt-32 pb-20 md:pb-28">
      <motion.div
        className="max-w-5xl mx-auto px-5 sm:px-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <SectionTitle eyebrow="Profil" children="Tentang Saya" />

        {/* Paragraf tentang */}
        <div className="mt-10 md:mt-16 max-w-3xl space-y-4 text-justify hyphens-auto text-cocoa-500 leading-8">
          <p>
            Saya memiliki ketertarigen pada dunia teknologi, khususnya UI/UX Design dan Web Design. Selama menjalani perkuliahan, saya telah mempelajari berbagai hal seputar teknologi informasi dan mengerjakan beberapa proyek, baik secara individu maupun kelompok.
          </p>
          <p>
            Melalui proyek-proyek tersebut, saya mendapatkan pengalaman dalam membuat desain aplikasi, merancang tampilan website, serta mempelajari bagaimana sebuah aplikasi dapat dibuat agar mudah dipahami dan digunakan.
          </p>
          <p>
            Saat ini, saya ingin terus menambah pengetahuan, mengembangkan keterampilan, dan mendapatkan pengalaman baru di dunia kerja, khususnya melalui kesempatan magang.
          </p>
        </div>

        {/* Ringkasan informasi */}
        <div className="mt-10 grid sm:grid-cols-2 gap-4">
          {aboutCards.map((card) => {
            const Icon = icons[card.title];
            return (
              <div
                key={card.title}
                className="flex gap-4 bg-white/70 border border-line rounded-2xl p-5 hover:shadow-lg hover:shadow-cocoa-900/5 hover:-translate-y-0.5 transition duration-300"
              >
                {Icon && (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-600">
                    <Icon />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-gold-600">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-semibold text-cocoa-900">{card.value}</p>
                  {card.note && (
                    <p className="mt-0.5 text-sm leading-6 text-cocoa-500">{card.note}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </motion.div>
    </section>
  );
}

export default About;