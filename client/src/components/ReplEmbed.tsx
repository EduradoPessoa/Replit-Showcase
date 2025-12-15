import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Code2, Maximize2 } from "lucide-react";

interface ReplEmbedProps {
  replUrl: string;
  title: string;
}

export function ReplEmbed({ replUrl, title }: ReplEmbedProps) {
  // Ensure the URL has the embed parameter
  const embedUrl = replUrl.includes('?') 
    ? `${replUrl}&embed=true` 
    : `${replUrl}?embed=true`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent border-primary/20 hover:bg-primary/10 hover:text-primary transition-colors">
          <Code2 className="w-4 h-4" />
          Visualização Rápida
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[90vw] h-[80vh] bg-[#0e1525] border-white/10 p-0 overflow-hidden">
        <DialogHeader className="px-4 py-3 border-b border-white/5 bg-[#0e1525] flex flex-row items-center justify-between">
          <DialogTitle className="text-white font-display text-lg">{title}</DialogTitle>
          <a 
            href={replUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mr-8"
          >
            Abrir no Replit <Maximize2 className="w-3 h-3" />
          </a>
        </DialogHeader>
        <div className="w-full h-full bg-black">
          <iframe 
            src={embedUrl} 
            title={title}
            className="w-full h-full border-0"
            sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
