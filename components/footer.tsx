import { Github, Linkedin, Mail, Download } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-2">Daisa Luise Monteiro</h3>
              <p className="text-gray-300 mb-4">Développeuse Web & Mobile</p>
              <div className="space-y-1 text-sm text-gray-400">
                <p>Dakar, Sénégal</p>
                <p>daisaluise@gmail.com</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Social</h4>
              <div className="flex gap-4">
                <a
                  href="https://github.com/DaisaLuiseMonteiro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/da%C3%AFsa-luise-monteiro-a35ba3257"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="mailto:daisaluise@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">CV</h4>
              <div className="flex flex-col gap-2">
                <a
                  href="/cv pdf/CV_Daisa_Luise_Monteiro.pdf"
                  download
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  CV Français
                </a>
                <a
                  href="/cv%20pdf/CV_Daisa_Luise_Monteiro%20format%20English).pdf"
                  download
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Download className="h-4 w-4" />
                  CV Anglais
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}