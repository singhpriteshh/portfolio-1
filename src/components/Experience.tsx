import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EXPERIENCES = [
  {
    role: "F(x) Data Labs Pvt. Ltd.",
    description:
      "Lidding the full stack development team in creating user-centric mobile and web applications, improving the user experience and increasing user engagement.",
    period: "Jan 2025 - Present",
  },
  {
    role: "Infolabz Pvt. Ltd.",
    description:
      "Developed and implemented design strategies for new product lines, collaborated closely with engineers and product managers.",
    period: "Jun 2024 - Dec 2025",
  },
  {
    role: "Ecell-SIT",
    description:
      "Worked as a Software Engineer in Ecell-SIT, where I was responsible for developing and maintaining software applications for the college.",
    period: "Mar 2023 - Dec 2024",
  },
];

export function Experience() {
  return (
    <section id="experience" className="space-y-12 scroll-mt-32">
      <div className="space-y-0">
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-white">
          2 YEARS OF
        </h2>
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]">
          EXPERIENCE
        </h2>
      </div>

      <div className="space-y-12">
        {EXPERIENCES.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative pl-4 border-l border-white/10 hover:border-[#FF4D00] transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#FF4D00] transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-gray-500 leading-relaxed max-w-xl text-sm">
                    {exp.description}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#FF4D00] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <p className="text-gray-600 text-sm font-medium">{exp.period}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
