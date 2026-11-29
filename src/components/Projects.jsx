import { useState } from "react";
import { motion } from "framer-motion";
import { FaImage } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { projects } from "../data/profile";
import { assetUrl, hasLink } from "../utils";

const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const GithubIcon = () => (
  <svg {...svgProps}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const FigmaIcon = () => (
  <svg {...svgProps}>
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
  </svg>
);

const linkIcons = { github: GithubIcon, figma: FigmaIcon };

function ProjectImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="aspect-[16/10] w-full bg-gradient-to-br from-cocoa-600 to-cocoa-700 flex items-center justify-center text-gold-400/60 text-5xl"
      >
        <FaImage />
      </div>
    );
  }

  // Deteksi tipe src: string path atau import Vite
  const imgSrc = typeof src === "string" && (src.startsWith("/") || src.startsWith("."))
    ? assetUrl(src)
    : src;

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[16/10] w-full object-cover object-top group-hover:scale-105 transition duration-500"
      key={src}
    />
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionTitle eyebrow="Karya">My Projects</SectionTitle>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col bg-cocoa-800 text-cream rounded-3xl shadow-xl shadow-cocoa-900/10 overflow-hidden"
            >
              <div className="overflow-hidden bg-white">
                <ProjectImage key={project.image} src={project.image} alt={project.title} />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-400 mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold mb-3">{project.title}</h3>

                <p className="text-cream/70 leading-7">{project.description}</p>

                {project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-gold-400/15 border border-gold-400/30 px-3 py-1 text-sm font-medium text-gold-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {project.links.filter((l) => hasLink(l.url)).length > 0 && (
                  <div className="mt-auto pt-6 flex flex-wrap gap-3">
                    {project.links
                      .filter((l) => hasLink(l.url))
                      .map(({ label, type, url }) => {
                        const Icon = linkIcons[type];
                        return (
                          <a
                            key={url}
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 font-semibold text-cocoa-900 hover:bg-gold-100 transition"
                          >
                            {Icon && <Icon />}
                            {label}
                          </a>
                        );
                      })}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;