import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export function TechStack() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-display text-white mb-4">Tecnologias & Skills</h2>
          <p className="text-gray-400">As ferramentas que uso para dar vida às ideias</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
              className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-medium cursor-default backdrop-blur-sm"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
