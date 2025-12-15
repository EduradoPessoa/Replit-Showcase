import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReplEmbed } from "@/components/ReplEmbed";

// Import generated images
// Note: In a real scenario, we'd have specific images. Here we use imports that will be resolved.
import img1 from "@assets/generated_images/abstract_blue_data_visualization_dashboard_interface_3d_glass.png";
import img2 from "@assets/generated_images/abstract_purple_mobile_app_flow_3d_shapes.png";

// Simple mapping for the mock data
const imageMap: Record<string, string> = {
  "project1": img1,
  "project2": img2,
  "project3": img1, // Reuse for demo
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="group flex flex-col h-full overflow-hidden border-border/50 bg-card/50 hover:border-primary/50 transition-colors duration-300">
        <div className="relative h-48 overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60" />
          <img 
            src={imageMap[project.image] || img1} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Overlay Actions */}
          <div className="absolute bottom-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <ReplEmbed replUrl={project.repoUrl} title={project.title} />
          </div>
        </div>
        
        <CardHeader>
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold font-display text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </div>
        </CardHeader>
        
        <CardContent className="flex-grow">
          <p className="text-muted-foreground mb-4 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="bg-secondary/50 text-secondary-foreground border-transparent">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter className="flex justify-between border-t border-border/50 pt-4 mt-2 shrink-0">
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-white flex items-center gap-2 transition-colors">
            <Github className="w-4 h-4" /> Código
          </a>
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-2 transition-colors">
            Demo ao Vivo <ExternalLink className="w-4 h-4" />
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
