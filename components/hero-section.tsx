"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail, Phone, ChevronDown } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">{t('name')}</h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-pretty">
              {t('subtitle')}
            </p>
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href="#contact">{t('contactMe')}</a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <a href="#projects">{t('viewProjects')} <ChevronDown className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                  <a href="https://github.com/DaisaLuiseMonteiro" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-2" /> GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                  <a href="https://www.linkedin.com/in/da%C3%AFsa-luise-monteiro-a35ba3257?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-2" /> LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                  <a href="https://wa.me/qr/7X7I5DTSAJDFK1" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-4 w-2" /> WhatsApp
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                  <a href="mailto:daisaluise@gmail.com">
                    <Mail className="mr-2 h-4 w-2" /> Email
                  </a>
                </Button>
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <a href="/cv pdf/CV_Daisa_Luise_Monteiro.pdf" download>
                    <Download className="mr-2 h-4 w-4" /> {t('downloadCvFr')}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <a href="/cv%20pdf/CV_Daisa_Luise_Monteiro%20format%20English).pdf" download>
                    <Download className="mr-2 h-4 w-4" /> {t('downloadCvEn')}
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-end">
            <img src="/image/daisaportfolio.jpeg" alt="Daisa Luise Monteiro" className="w-96 h-96 object-cover rounded-full" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </a>
    </section>
  )
}
