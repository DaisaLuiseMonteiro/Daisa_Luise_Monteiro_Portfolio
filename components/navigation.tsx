"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const navItems = [
    { name: t('home'), href: "#hero" },
    { name: t('about'), href: "#about" },
    { name: t('skills'), href: "#skills" },
    { name: t('projects'), href: "#projects" },
    { name: t('education'), href: "#education" },
    { name: t('contact'), href: "#contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const changeLanguage = (lang: 'fr' | 'en') => {
    setLanguage(lang)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="text-xl font-bold text-primary">
            Daisa Luise Monteiro
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ))}
            {/* <div className="flex items-center gap-1 ml-8">
              <Button
                variant={language === 'fr' ? 'default' : 'outline'}
                size="sm"
                className="px-2 py-1 text-xs"
                onClick={() => changeLanguage('fr')}
              >
                FR
              </Button>
              <Button
                variant={language === 'en' ? 'default' : 'outline'}
                size="sm"
                className="px-2 py-1 text-xs"
                onClick={() => changeLanguage('en')}
              >
                EN
              </Button>
            </div> */}
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
              <Button
                variant={language === 'fr' ? 'default' : 'outline'}
                size="sm"
                className="flex-1 text-xs"
                onClick={() => changeLanguage('fr')}
              >
                Français
              </Button>
              <Button
                variant={language === 'en' ? 'default' : 'outline'}
                size="sm"
                className="flex-1 text-xs"
                onClick={() => changeLanguage('en')}
              >
                English
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
