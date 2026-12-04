"use client"
import React from 'react'
import { useTranslations } from 'next-intl'
import { SectionHeading } from '@/components/container/section-heading';

export const Welcome = () => {
  const t = useTranslations('Welcome');
  
  return (
    <section className="w-full min-w-0 max-w-full overflow-hidden bg-background text-foreground font-mono border border-border">
      <div className="p-4 sm:p-8 space-y-3 min-w-0">
        <SectionHeading
          eyebrow="00 // System dossier"
          title={t("Presentation")}
          description={t("Developper")}
          titleAs="h1"
          size="display"
          className="mb-0"
        />
        <div className="flex items-center justify-between gap-2 pt-4 border-t border-border text-[10px] text-muted-foreground uppercase tracking-widest">
          <span className="truncate">Dossier // 00</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-primary rounded-full"></span>
            Active
          </span>
        </div>
      </div>
    </section>
  )
}

