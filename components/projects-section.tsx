import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

const projects = [
  {
    title: "Application de gestion des salaires",
    description: "Application de gestion des salaires (calcul heures, primes, déductions, rapports PDF/Excel).",
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "React", "Docker"],
    image: "",
    github: "https://github.com/DaisaLuiseMonteiro/getion-des-entreprises",
  },
  {
    title: "Gestion des apprenants d'ODC",
    description: "Plateforme de gestion des apprenants (profils, inscriptions, progression, évaluations).",
    stack: ["Node.js", "Express", "React", "MySQL/PostgreSQL"],
    image: "",
    github: "https://github.com/DaisaLuiseMonteiro",
  },
  {
    title: "Projet MaxIT",
    description: "Mini framework maison avec authentification, validation des données et architecture modulaire.",
    stack: ["PHP", "PostgreSQL/MySQL", "OOP", "MVC"],
    image: "",
    github: "https://github.com/DaisaLuiseMonteiro/maxit-project",
  },
  {
    title: "Projet Final TODO",
    description: "Application de gestion de tâches avec authentification, CRUD complet et gestion des statuts.",
    stack: ["React", "Vite", "TailwindCSS", "Node.js", "Express", "Prisma", "JWT"],
    image: "",
    github: "https://github.com/DaisaLuiseMonteiro/to-do-app",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Projets</h2>

        <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {projects.map((project) => (
            <Card key={project.title} className="p-4">
              <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  Code GitHub
                </a>
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
