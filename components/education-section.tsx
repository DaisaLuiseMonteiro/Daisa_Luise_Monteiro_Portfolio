import { Card } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

const education = [
  {
    year: "2025",
    title: "Formation en développement web mobile",
    institution: "Sonatel Academy",
  },
  {
    year: "2024-2025",
    title: "Licence 3 Génie logiciel",
    institution: "AFI l'UE",
  },
  {
    year: "2023-2024",
    title: "Licence 2 Génie logiciel",
    institution: "AFI l'UE",
  },
  {
    year: "2022-2023",
    title: "Licence 1 Informatique",
    institution: "Université Dakar Bourguiba",
  },
  {
    year: "2021-2022",
    title: "Baccalauréat",
    institution: "",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Formation</h2>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden sm:block" />

            <div className="space-y-6">
              {education.map((item, index) => (
                <div key={index} className="relative">
                  <Card className="p-6 sm:ml-16">
                    {/* Timeline dot */}
                    <div className="absolute left-8 top-8 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 hidden sm:block" />

                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0 sm:hidden">
                        <GraduationCap className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-primary font-semibold mb-1">{item.year}</div>
                        <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                        {item.institution && <p className="text-muted-foreground">{item.institution}</p>}
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
