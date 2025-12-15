import { motion } from "framer-motion";
import { ArrowRight, Code } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_dark_tech_background_with_geometric_glass_shapes.png";
import profileImg from "@assets/edu_1765820556180.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Tech Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/80 to-background" />
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 relative w-40 h-40 mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-500 rounded-full blur-xl opacity-50 animate-pulse" />
            <img 
              src={profileImg} 
              alt="Profile" 
              className="relative w-full h-full object-cover rounded-full border-4 border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-medium uppercase tracking-widest text-primary border border-primary/20 rounded-full bg-primary/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Disponível para contratação
          </div>
          
          <h1 className="max-w-4xl mx-auto mb-6 text-5xl font-bold tracking-tighter text-white md:text-7xl font-display">
            Construindo o <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Futuro Digital</span>
            <br /> Um App por vez.
          </h1>
          
          <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-400 md:text-xl">
            Sou um Desenvolvedor Full Stack especializado em aplicações web de alta performance. 
            Transformo problemas complexos em soluções elegantes e escaláveis usando tecnologias modernas.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a 
              href="#work"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-background bg-white rounded-full hover:bg-gray-200 transition-all hover:scale-105"
            >
              Ver meus trabalhos
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-bold text-white border border-white/20 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              Entre em contato
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
