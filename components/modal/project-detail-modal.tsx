"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import {
  ExternalLink,
  Github,
  Calendar,
  Terminal as TerminalIcon,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Terminal as TerminalWindow } from "@/components/magicui/terminal";
import { Model } from "@/model/ProjectModel";

interface ProjectDetailModalProps {
  project: Model | null;
  isOpen: boolean;
  onClose: () => void;
  locale?: string;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
  locale = "fr",
}) => {
  if (!project) return null;

  const isFr = locale === "fr";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex h-[min(90vh,900px)] max-h-[90vh] w-[calc(100vw-2rem)] max-w-5xl flex-col overflow-hidden rounded-2xl border-0 bg-transparent p-0 font-mono shadow-2xl md:max-w-5xl lg:max-w-5xl [&>button:last-child]:right-3 [&>button:last-child]:top-2 [&>button:last-child]:z-50 [&>button:last-child]:text-zinc-300 [&>button:last-child]:hover:bg-white/10 [&>button:last-child]:hover:text-white">
        <TerminalWindow
          mode="window"
          title={isFr ? "FENÊTRE PROJET" : "PROJECT WINDOW"}
          status=""
          className="min-h-0 max-h-[90vh] rounded-2xl border-zinc-700 bg-zinc-950 shadow-2xl"
          contentClassName="min-h-0 flex-1 overflow-y-auto bg-background text-foreground"
        >
          {project.img && (
            <div className="relative w-full border-b border-border bg-background p-2">
              <div className="relative h-56 w-full overflow-hidden rounded-lg border border-border sm:h-[50vh]">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="absolute left-4 top-4">
                <Badge className="rounded-none bg-card text-card-foreground border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-widest shadow-sm">
                  {project.type}
                </Badge>
              </div>
            </div>
          )}

          <div className="space-y-6 p-5 sm:p-8">
            <DialogHeader className="space-y-3 text-left">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <TerminalIcon className="h-3.5 w-3.5" />
                <span>{isFr ? "Dossier // Projet" : "Project // Details"}</span>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <DialogTitle className="font-serif text-3xl leading-none tracking-tight text-foreground sm:text-4xl">
                  {project.title}
                </DialogTitle>
                {project.date && (
                  <div className="flex items-center border border-border bg-card px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    <Calendar className="mr-1.5 h-3.5 w-3.5" />
                    {project.date}
                  </div>
                )}
              </div>
              <DialogDescription className="font-sans text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </DialogDescription>
            </DialogHeader>

            {project.longDescription && (
              <div className="space-y-3 border-t border-border pt-5">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {isFr ? "Aperçu détaillé du projet" : "Detailed Overview"}
                </h4>
                <div className="prose max-w-none rounded-lg border border-border bg-card p-4 font-sans text-sm leading-relaxed text-muted-foreground dark:prose-invert">
                  <Markdown>{project.longDescription}</Markdown>
                </div>
              </div>
            )}

            {project.technology && project.technology.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  {isFr ? "Technologies & Outils" : "Technologies & Tools"}
                </h4>
                <div className="flex w-fit flex-wrap gap-2">
                  {project.technology.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-md border border-border/70 bg-muted font-mono text-[10px]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-3 border-t border-border bg-background/95 py-4 backdrop-blur">
              {project.link && (
                <Button variant="outline" asChild className="h-11 gap-2 rounded-lg px-6 font-mono text-xs uppercase tracking-wider">
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4" />
                    {isFr ? "Code Source" : "Source Code"}
                  </Link>
                </Button>
              )}
              {project.href && project.href !== "#" && (
                <Button asChild className="h-11 gap-2 rounded-lg px-6 font-mono text-xs uppercase tracking-wider">
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {isFr ? "Voir la Démo" : "Live Demo"}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </TerminalWindow>
      </DialogContent>
    </Dialog>
  );
};
