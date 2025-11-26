"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Send, Phone, MessageCircle, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Message envoyé ! (simulé pour l'instant)")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Contact</h2>
        <p className="text-lg text-muted-foreground text-center mb-8">
          N'hésitez pas à me contacter pour discuter de vos projets ou opportunités de collaboration.
        </p>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
          <div className="flex-1 flex flex-col gap-3">
            <Card className="p-3 flex-1">
              <div className="flex items-center gap-3 h-full">
                <Mail className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">daisaluise@gmail.com</p>
                </div>
              </div>
            </Card>
            <Card className="p-3 flex-1">
              <div className="flex items-center gap-3 h-full">
                <Phone className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Téléphone</p>
                  <p className="text-sm text-muted-foreground">775312571</p>
                </div>
              </div>
            </Card>
            <Card className="p-3 flex-1">
              <div className="flex items-center gap-3 h-full">
                <MessageCircle className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">WhatsApp</p>
                  <a href="https://wa.me/qr/7X7I5DTSAJDFK1" target="_blank" className="text-sm text-primary hover:underline">
                    Contacter
                  </a>
                </div>
              </div>
            </Card>
            <Card className="p-3 flex-1">
              <div className="flex items-center gap-3 h-full">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Localisation</p>
                  <p className="text-sm text-muted-foreground">Dakar, Sénégal</p>
                </div>
              </div>
            </Card>
            <Card className="p-3 flex-1">
              <div className="flex items-center gap-3 h-full">
                <Clock className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-medium">Temps de réponse</p>
                  <p className="text-sm text-muted-foreground">24H</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="flex-1 p-6 sm:p-8">
            <h3 className="text-xl font-semibold mb-4">Envoyez-moi un message</h3>
            <form action="mailto:daisaluise@gmail.com" method="post" encType="text/plain" className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nom
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Votre message..."
                  rows={5}
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                <Send className="h-4 w-4 mr-2" />
                Envoyer le message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}
