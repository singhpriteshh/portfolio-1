import { motion } from "framer-motion";
import {
  Server,
  Code2,
  Zap,
  Globe,
  LayoutTemplate,
  Box,
  FileCode,
  CheckCircle2,
  Database,
} from "lucide-react";

const STACK = [
  { icon: FileCode, name: "TypeScript", type: "Language" },
  { icon: Code2, name: "React.js", type: "Frontend Library" },
  { icon: Box, name: "Next.js", type: "React Framework" },
  { icon: Server, name: "Node.js", type: "Runtime Environment" },
  { icon: Globe, name: "Express.js", type: "Web Framework" },
  { icon: Zap, name: "FastAPI", type: "Web Framework" },
  { icon: Database, name: "MongoDB", type: "NoSQL Database" },
  { icon: Box, name: "PostgreSQL", type: "Relational Database" },
  { icon: CheckCircle2, name: "Mongoose", type: "ODM" },
  { icon: LayoutTemplate, name: "Redis", type: "In-memory Store" },
];

export function TechStack() {
  return (
    <section className="space-y-12">
      <div className="space-y-0">
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-white">
          PREMIUM
        </h2>
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]">
          TECH STACK
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {STACK.map((tech, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center text-center gap-4 p-4 md:p-6 rounded-2xl hover:bg-white/5 transition-colors group cursor-default border border-white/5 hover:border-white/10"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
              <tech.icon className="w-8 h-8 text-black" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#FF4D00] transition-colors">
                {tech.name}
              </h3>
              <p className="text-gray-500 text-xs mt-1">{tech.type}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
