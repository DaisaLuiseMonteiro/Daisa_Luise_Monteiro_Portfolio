import { Card } from "@/components/ui/card"
import { Users, Lightbulb, Target, Zap, Heart, TrendingUp } from "lucide-react"

const softSkills = [
  { name: "Autonomie", icon: Target },
  { name: "Vulgarisation", icon: Lightbulb },
  { name: "Esprit d'équipe", icon: Users },
  { name: "Créativité", icon: Zap },
  { name: "Adaptabilité", icon: TrendingUp },
  { name: "Persévérance", icon: Heart },
]

export function SoftSkillsSection() {
  return (
    <section id="soft-skills" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Soft Skills & Qualités</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {softSkills.map((skill) => {
            const Icon = skill.icon
            return (
              <Card key={skill.name} className="p-6 text-center hover:bg-accent/50 transition-colors">
                <div className="flex flex-col items-center gap-3">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">{skill.name}</h3>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
