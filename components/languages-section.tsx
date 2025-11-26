import { Card } from "@/components/ui/card"
import { Globe, BookOpen } from "lucide-react"

const languages = [
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Moyen" },
  { name: "Wolof", level: "Courant" },
]

const hobbies = ["Sport", "Crochet", "Lecture"]

export function LanguagesSection() {
  return (
    <section id="languages" className="py-20 sm:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Langues & Loisirs</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Langues</h3>
            </div>
            <div className="space-y-3">
              {languages.map((lang) => (
                <div key={lang.name} className="flex justify-between items-center">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-sm text-muted-foreground">{lang.level}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Loisirs</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {hobbies.map((hobby) => (
                <span key={hobby} className="px-4 py-2 bg-muted rounded-full text-foreground">
                  {hobby}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
