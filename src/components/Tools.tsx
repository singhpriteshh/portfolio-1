import { motion } from "framer-motion";
import {
  GitBranch,
  Github,
  Terminal,
  Send,
  Box,
  Play,
  Triangle,
  Cloud,
  Server,
  TrainFront,
  HardDrive,
  CreditCard,
  Figma,
  Trello,
  FileText,
  Globe,
} from "lucide-react";

const TOOLS = [
  { icon: GitBranch, name: "Git", type: "Version Control" },
  { icon: Github, name: "GitHub", type: "Platform" },
  { icon: Terminal, name: "VS Code", type: "Editor" },
  { icon: Send, name: "Postman", type: "API Testing" },
  { icon: Box, name: "Docker", type: "Containerization" },
  { icon: Play, name: "GitHub Actions", type: "CI/CD" },
  { icon: Triangle, name: "Vercel", type: "Deployment" },
  { icon: Globe, name: "Netlify", type: "Deployment" }, // Replaced generic Cloud with Globe for distinctness
  { icon: Cloud, name: "Render", type: "Cloud Hosting" },
  { icon: TrainFront, name: "Railway", type: "Infrastructure" },
  { icon: HardDrive, name: "AWS (S3/EC2)", type: "Cloud Services" },
  { icon: Server, name: "Nginx", type: "Web Server" },
  { icon: CreditCard, name: "Stripe", type: "Payments" },
  { icon: Figma, name: "Figma", type: "Design" },
  { icon: Trello, name: "Jira", type: "Project Mgmt" },
  { icon: FileText, name: "Notion", type: "Productivity" },
];

export function Tools() {
  return (
    <section id="tools" className="space-y-12 scroll-mt-32">
      <div className="space-y-0">
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-white">
          PREMIUM
        </h2>
        <h2 className="text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter text-[#2A2A2A]">
          TOOLS
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOOLS.map((tool, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors group cursor-default"
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0">
              <tool.icon className="w-8 h-8 text-black" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#FF4D00] transition-colors">
                {tool.name}
              </h3>
              <p className="text-gray-500 text-sm">{tool.type}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
