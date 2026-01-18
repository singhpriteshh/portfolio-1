import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: 0,
    title: "GEO Brand Tracker",
    category: "Brand tracking application accross all AI platforms",
    image: "https://searchengineland.com/wp-content/seloads/2025/12/Transkriptor-20251210-header.jpg",
    link: "http://98.94.150.104:3000/"
  },
  {
    id: 1,
    title: "Agent",
    category: "Chat Application with AI integration",
    image:
      "https://agent.fxis.ai/fxis.ai.jpg",
    link: "https://agent.fxis.ai/"
  },
  {
    id: 2,
    title: "BGfit.in",
    category: "E-Commerce website for a clothing brand",
    image:
      "https://bgfit.in/images/logo.png",
    link: "https://Bgfit.in/"
  },
  {
    id: 3,
    title: "Report Generator",
    category: "Report Generator for a company visits by a team",
    image:
      "https://yt3.googleusercontent.com/ytc/AIdro_kFBowQIQQReBSQmo8jee1cBYkhMWF5H465bIeZY_eS7w=s900-c-k-c0x00ffffff-no-rj",
    link: "https://report.fxis.ai/"
  },
];

export function Projects() {
  return (
    <section id="projects" className="space-y-12 scroll-mt-32">
      <div className="space-y-0">
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-white">
          RECENT
        </h2>
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]">
          PROJECTS
        </h2>
      </div>

      <div className="space-y-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-center justify-between cursor-pointer"
          >
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-500">{project.category}</p>
              </div>
            </a>

            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-[#FF4D00] group-hover:text-white group-hover:border-[#FF4D00] transition-colors">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
