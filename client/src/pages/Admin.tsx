import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Plus, Trash2, Edit, ArrowLeft, Upload, X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useUpload } from "@/hooks/use-upload";
import type { Project, InsertProject } from "@shared/schema";

type ProjectFormData = Omit<InsertProject, 'tags'> & { tags: string };

const emptyProject: ProjectFormData = {
  title: "",
  description: "",
  longDescription: "",
  tags: "",
  imageUrl: "",
  demoUrl: "",
  repoUrl: "",
};

export default function Admin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<ProjectFormData>(emptyProject);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { uploadFile, isUploading, progress } = useUpload({
    onSuccess: (response) => {
      setFormData(prev => ({ ...prev, imageUrl: response.uploadURL.split('?')[0] }));
      setImagePreview(response.uploadURL.split('?')[0]);
      toast({ title: "Imagem enviada!", description: "A imagem foi carregada com sucesso." });
    },
    onError: (error) => {
      toast({ title: "Erro no upload", description: error.message, variant: "destructive" });
    },
  });

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      return res.json();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertProject) => {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Projeto criado!", description: "O projeto foi adicionado ao portfólio." });
      resetForm();
    },
    onError: () => {
      toast({ title: "Erro", description: "Falha ao criar o projeto.", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertProject> }) => {
      const res = await fetch(`/api/projects/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Projeto atualizado!", description: "As alterações foram salvas." });
      resetForm();
    },
    onError: () => {
      toast({ title: "Erro", description: "Falha ao atualizar o projeto.", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete project");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Projeto removido!", description: "O projeto foi deletado do portfólio." });
    },
    onError: () => {
      toast({ title: "Erro", description: "Falha ao deletar o projeto.", variant: "destructive" });
    },
  });

  const resetForm = () => {
    setFormData(emptyProject);
    setEditingId(null);
    setIsFormOpen(false);
    setImagePreview(null);
  };

  const handleEdit = (project: Project) => {
    setFormData({
      title: project.title,
      description: project.description,
      longDescription: project.longDescription || "",
      tags: project.tags.join(", "),
      imageUrl: project.imageUrl || "",
      demoUrl: project.demoUrl || "",
      repoUrl: project.repoUrl || "",
    });
    setImagePreview(project.imageUrl || null);
    setEditingId(project.id);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const projectData: InsertProject = {
      ...formData,
      tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean),
    };

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: projectData });
    } else {
      createMutation.mutate(projectData);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadFile(file);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold font-display text-white">Gerenciar Projetos</h1>
          </div>
          <Button 
            onClick={() => { resetForm(); setIsFormOpen(true); }}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-2" /> Novo Projeto
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-white font-display">
                  {editingId ? "Editar Projeto" : "Novo Projeto"}
                </CardTitle>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Título *</label>
                      <Input
                        required
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Nome do projeto"
                        className="bg-background/50 border-white/10 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Tags (separadas por vírgula)</label>
                      <Input
                        value={formData.tags}
                        onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                        placeholder="React, TypeScript, Node.js"
                        className="bg-background/50 border-white/10 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Descrição curta *</label>
                    <Input
                      required
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Uma breve descrição do projeto"
                      className="bg-background/50 border-white/10 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Descrição detalhada</label>
                    <Textarea
                      value={formData.longDescription || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, longDescription: e.target.value }))}
                      placeholder="Conte mais sobre o projeto, tecnologias usadas, desafios..."
                      className="min-h-[120px] bg-background/50 border-white/10 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Imagem do Projeto</label>
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-lg cursor-pointer hover:border-primary/50 transition-colors">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            disabled={isUploading}
                          />
                          <div className="text-center">
                            {isUploading ? (
                              <div className="text-gray-400">
                                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2" />
                                <span className="text-sm">{progress}%</span>
                              </div>
                            ) : (
                              <>
                                <Upload className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                                <span className="text-sm text-gray-400">Clique para fazer upload</span>
                              </>
                            )}
                          </div>
                        </label>
                      </div>
                      {imagePreview && (
                        <div className="relative w-32 h-32 rounded-lg overflow-hidden border border-white/10">
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => { setImagePreview(null); setFormData(prev => ({ ...prev, imageUrl: "" })); }}
                            className="absolute top-1 right-1 p-1 bg-black/50 rounded-full hover:bg-black/80"
                          >
                            <X className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">URL do Demo (app rodando)</label>
                      <Input
                        value={formData.demoUrl || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, demoUrl: e.target.value }))}
                        placeholder="https://projeto.replit.app"
                        className="bg-background/50 border-white/10 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">URL do Repositório (Replit)</label>
                      <Input
                        value={formData.repoUrl || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, repoUrl: e.target.value }))}
                        placeholder="https://replit.com/@usuario/projeto"
                        className="bg-background/50 border-white/10 text-white"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2 border-t border-white/5 pt-4">
                  <Button type="button" variant="ghost" onClick={resetForm}>
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={createMutation.isPending || updateMutation.isPending}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {editingId ? "Salvar Alterações" : "Criar Projeto"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </motion.div>
        )}

        {isLoading ? (
          <div className="text-center py-12 text-gray-400">Carregando projetos...</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">Nenhum projeto cadastrado ainda.</p>
            <Button 
              onClick={() => setIsFormOpen(true)}
              className="bg-primary text-primary-foreground"
            >
              <Plus className="w-4 h-4 mr-2" /> Adicionar primeiro projeto
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="bg-card border-border overflow-hidden group">
                  {project.imageUrl && (
                    <div className="h-40 overflow-hidden">
                      <img 
                        src={project.imageUrl.startsWith('/objects/') ? project.imageUrl : project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-white font-display text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-sm line-clamp-2 mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2 border-t border-white/5 pt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(project)}
                      className="text-gray-400 hover:text-white"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteMutation.mutate(project.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
