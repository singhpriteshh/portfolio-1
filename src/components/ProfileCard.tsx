import { Linkedin, Twitter, Github, Instagram } from "lucide-react";

export function ProfileCard() {
  return (
    <div className="bg-white rounded-4xl p-8 flex flex-col items-center text-center lg:h-[calc(100vh-12rem)] lg:sticky lg:top-8 mb-16">
      {/* Profile Image & Decor */}
      <div className="relative w-full aspect-4/5 rounded-4xl overflow-hidden mb-8 group bg-[#151312]">
        {/* Abstract Background Shapes (Orange/Red as in screenshot) */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4D00] rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FF4D00] rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/2"></div>

        <img
          src="/images/profile.jpg"
          alt="Profile"
          // Using grayscale and contrast to match mody vibe
          className="relative w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
        />

        {/* Floating Icon Badge */}
        <div className="absolute bottom-6 right-6 bg-white p-3 rounded-full shadow-xl">
          <div className="w-6 h-6 bg-[#FF4D00] rounded-full flex items-center justify-center text-white text-xs font-bold">
            🔥
          </div>
        </div>
      </div>

      <h2 className="text-4xl font-extrabold text-[#151312] tracking-tight mb-2">
        Pritesh Singh
      </h2>

      <div className="w-full h-px bg-gray-200 my-6 relative">
        <div className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-2">
          <div className="w-2 h-2 rounded-full bg-[#FF4D00]"></div>
        </div>
      </div>

      <p className="text-gray-500 text-sm leading-relaxed max-w-[280px] mb-8">
        A Software Engineer who has developed countless innovative solutions.
      </p>

      {/* Social Icons */}
      <div className="flex items-center gap-4 mt-auto">
        <a href="https://www.linkedin.com/in/singhpriteshh/" target="_blank">
          <SocialIcon icon={<Linkedin className="w-5 h-5" />} />
        </a>
        <a href="https://twitter.com/singhpriteshh" target="_blank">
          <SocialIcon icon={<Twitter className="w-5 h-5" />} />
        </a>
        <a href="https://github.com/singhpriteshh" target="_blank">
          <SocialIcon icon={<Github className="w-5 h-5" />} />
        </a>
        <a href="https://www.instagram.com/singhpriteshh" target="_blank">
          <SocialIcon icon={<Instagram className="w-5 h-5" />} />
        </a>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#FF4D00] hover:border-[#FF4D00] transition-colors cursor-pointer">
      {icon}
    </button>
  );
}
