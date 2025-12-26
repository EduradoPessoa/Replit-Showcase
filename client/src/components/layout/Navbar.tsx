import { Link } from "wouter";
import { motion } from "framer-motion";
import { Code2, Github, Twitter, Linkedin, Settings } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-white/5"
    >
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <Code2 className="w-8 h-8 text-primary" />
        <span className="text-xl font-bold font-display tracking-tight text-white">
          DEV.<span className="text-primary">PORTFOLIO</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
        <a href="#work" className="hover:text-white transition-colors">Projetos</a>
        <a href="#about" className="hover:text-white transition-colors">Sobre</a>
        <a href="#contact" className="hover:text-white transition-colors">Contato</a>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/admin" className="p-2 text-gray-400 hover:text-primary transition-colors" title="Gerenciar Projetos">
          <Settings className="w-5 h-5" />
        </Link>
        <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors">
          <Github className="w-5 h-5" />
        </a>
        <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors">
          <Twitter className="w-5 h-5" />
        </a>
        <a href="#" className="p-2 text-gray-400 hover:text-white transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </motion.nav>
  );
}
