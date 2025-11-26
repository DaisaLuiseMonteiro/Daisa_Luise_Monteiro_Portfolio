import { Card } from "@/components/ui/card"
import { Code2, Wrench, Database, Cloud } from "lucide-react"

const skillCategories = [
  {
    title: "Langages",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Java", "C", "Python", "Dart", "Tailwind"],
  },
  {
    title: "Frameworks & Outils",
    icon: Wrench,
    skills: ["Node.js", "Express", "Laravel", "Angular", "Spring Boot", "React", "UML", "Figma", "Django", "Flutter"],
  },
  {
    title: "Bases de données",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "Cassandra"],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: ["Git", "GitHub", "Docker", "GitHub Actions", "Railway", "Render", "InfinityFree"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Compétences</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.title} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-sm bg-muted rounded-full text-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
