import { Layers, Monitor } from "lucide-react";
import { ArrowRight } from "lucide-react";

export function ServiceCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
      {/* Orange Card */}
      <div className="bg-[#FF4D00] rounded-4xl p-8 h-[240px] relative flex flex-col justify-between overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Layers className="text-white w-6 h-6" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white uppercase leading-tight mb-4">
            Problem Solver, <br /> System Designer
          </h3>
          <div className="flex justify-end">
            <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#FF4D00] transition-colors">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Green Card */}
      <div className="bg-[#C5FF41] rounded-4xl p-8 h-[240px] relative flex flex-col justify-between overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
        <div className="bg-black/10 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Monitor className="text-black w-6 h-6" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-black uppercase leading-tight mb-4">
            Figma, <br /> ReactJS
          </h3>
          <div className="flex justify-end">
            <div className="w-10 h-10 border border-black/10 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-[#C5FF41] transition-colors">
              <ArrowRight className="w-5 h-5 text-black group-hover:text-[#C5FF41]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
