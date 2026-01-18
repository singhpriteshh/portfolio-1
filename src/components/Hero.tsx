import { motion } from "framer-motion";
import { ServiceCards } from "./ServiceCards";

export function Hero() {
  return (
    <section className="flex flex-col gap-8">
      <div className="space-y-0">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-7xl lg:text-9xl font-bold leading-[0.85] tracking-tighter text-white"
        >
          SOFTWARE
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-7xl lg:text-9xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]"
        >
          ENGINEER
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-lg max-w-lg mt-4 leading-relaxed"
      >
        Passionate about creating intuitive and engaging user experiences.
        Specialized in transforming ideas into beautifully crafted products.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex gap-12 mt-8 mb-8"
      >
        <Stat number="+2" label="Years of Experience" />
        <Stat number="+15" label="Projects Completed" />
        <Stat number="+5" label="Worldwide Clients" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <ServiceCards />
      </motion.div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="space-y-1">
      <h4 className="text-5xl font-bold text-white tracking-tight">{number}</h4>
      <p className="text-xs text-gray-500 uppercase tracking-widest max-w-[80px] leading-tight">
        {label}
      </p>
    </div>
  );
}
