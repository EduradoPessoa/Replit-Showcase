import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { TechStack } from "@/components/TechStack";
import { Contact } from "@/components/Contact";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="work" className="py-24 container px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-4xl font-bold font-display text-white mb-4">Projetos em Destaque</h2>
              <p className="text-gray-400 max-w-xl">
                Uma seleção dos meus trabalhos recentes, variando de aplicações web complexas a interfaces experimentais.
              </p>
            </div>
            <div className="hidden md:block h-[1px] flex-1 bg-white/10 ml-8 mb-2" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>

        <TechStack />
        <Contact />
      </main>

      <footer className="py-8 text-center text-sm text-gray-600 border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Desenvolvedor Replit. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
