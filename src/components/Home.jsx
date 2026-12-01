import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaDownload } from "react-icons/fa";
import SkillsRow from "./SkillsRow";
import { assetUrl } from "../utils";
import { profile } from "../data/profile";

function Home() {
  return (
    <section id="home" className="min-h-[100svh] pt-20 sm:pt-28">
      <motion.div
        className="max-w-5xl mx-auto px-5 sm:px-8"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Foto + perkenalan */}
        <div className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[11rem_1fr] md:grid-cols-[17rem_1fr] lg:grid-cols-[20rem_1fr] gap-x-5 sm:gap-x-8 md:gap-x-12 gap-y-6 items-center">
          <div className="md:row-span-2">
            <img
              src={assetUrl("/profile.png")}
              alt="Reditya Nur Karomah"
              className="w-full aspect-[4/5] rounded-t-[999px] rounded-b-2xl object-cover shadow-xl shadow-cocoa-900/15"
            />
          </div>

          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              Halo, saya
            </p>
            <h1 className="mt-2 text-[1.65rem] leading-tight sm:text-4xl lg:text-5xl font-semibold text-cocoa-900">
              Reditya Nur Karomah
            </h1>
            <h2 className="mt-2 sm:mt-3 min-h-[1.5rem] text-sm sm:text-lg lg:text-xl font-sans font-semibold text-gold-600 tracking-normal">
              <Typewriter
                words={["UI/UX Designer & Web Designer"]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={2500}
              />
            </h2>
            <p className="mt-3 sm:mt-5 text-sm sm:text-base leading-6 sm:leading-8 text-cocoa-500 max-w-xl">
              Tertarik dengan dunia desain dan teknologi, serta senang mengeksplorasi ide melalui berbagai karya digital.
            </p>
          </div>

          <div className="col-span-2 md:col-span-1 md:col-start-2 flex flex-col gap-5">
            <div className="flex flex-col min-[420px]:flex-row gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center rounded-full bg-cocoa-800 px-7 py-3 font-semibold text-cream hover:bg-cocoa-600 transition-colors"
              >
                Lihat Project
                <FaDownload className="hidden" />
                
              </a>
              <a
                href={`${assetUrl(profile.cv)}?v=${profile.cvVersion}`}
                download={profile.cvFileName}
                className="inline-flex items-center justify-center rounded-full border-2 border-cocoa-800 px-7 py-3 font-semibold text-cocoa-800 hover:bg-cocoa-800 hover:text-cream transition-colors"
              >
                <FaDownload className="text-sm" />
                Download CV
              </a>
            </div>
            <SkillsRow />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Home;