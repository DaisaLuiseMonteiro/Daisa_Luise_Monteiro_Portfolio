import { Card } from "@/components/ui/card"
import { MapPin, Mail, Phone, Github } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">À propos</h2>

        <div className="max-w-4xl mx-auto">
          <Card className="p-6 sm:p-8 mb-8">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Développeuse web et mobile passionnée par la création d'applications innovantes et performantes. Je
              combine créativité et compétences techniques pour transformer des idées en solutions digitales concrètes.
              Mon parcours m'a permis de maîtriser un large éventail de technologies, du développement frontend au
              backend, en passant par les bases de données et le DevOps.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Toujours en quête d'apprentissage et d'amélioration, j'aime relever de nouveaux défis et collaborer sur
              des projets stimulants qui font la différence.
            </p>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Localisation</h3>
                  <p className="text-muted-foreground">Dakar, Sénégal</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a
                    href="mailto:daisaluise@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    daisaluise@gmail.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Téléphone</h3>
                  <a href="tel:+221775312571" className="text-muted-foreground hover:text-primary transition-colors">
                    +221 77 531 25 71
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Github className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">GitHub</h3>
                  <a
                    href="https://github.com/DaisaLuiseMonteiro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    @DaisaLuiseMonteiro
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
