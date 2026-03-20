/**
 * Contact Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Formulaire de contact
 * - Informations de contact
 * - CTA final
 */

import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }
    toast.success("Message envoyé avec succès ! Nous vous recontacterons bientôt.");
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative py-20 md:py-32 bg-gradient-to-br from-[#1A365D] to-[#0D9488] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-merriweather font-bold text-white text-3xl md:text-4xl mb-6">
            Prêt à transformer votre présence digitale ?
          </h2>
          <p className="text-white/80 font-lato text-lg">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et obtenir un devis gratuit.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div className="bg-white rounded-xl p-8 shadow-xl">
            <h3 className="font-merriweather font-bold text-[#1A365D] text-2xl mb-6">
              Envoyez-nous un message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block font-lato font-semibold text-foreground mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all font-lato"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-lato font-semibold text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all font-lato"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-lato font-semibold text-foreground mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+33 6 XX XX XX XX"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all font-lato"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block font-lato font-semibold text-foreground mb-2">
                  Entreprise
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Nom de votre entreprise"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all font-lato"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-lato font-semibold text-foreground mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet..."
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all font-lato resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-lato font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 group"
              >
                <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                Envoyer le message
              </Button>

              <p className="text-foreground/60 font-lato text-xs text-center">
                * Champs obligatoires
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F59E0B] rounded-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-merriweather font-bold text-white mb-1">
                    Email
                  </h4>
                  <p className="text-white/80 font-lato">
                    contact@services-it.fr
                  </p>
                  <p className="text-white/60 font-lato text-sm">
                    Réponse sous 24h
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F59E0B] rounded-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-merriweather font-bold text-white mb-1">
                    Téléphone
                  </h4>
                  <p className="text-white/80 font-lato">
                    +33 1 XX XX XX XX
                  </p>
                  <p className="text-white/60 font-lato text-sm">
                    Lun-Ven : 9h-18h
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#F59E0B] rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-merriweather font-bold text-white mb-1">
                    Localisation
                  </h4>
                  <p className="text-white/80 font-lato">
                    Paris, France
                  </p>
                  <p className="text-white/60 font-lato text-sm">
                    Disponible partout en France
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-[#F59E0B]/20 to-[#F59E0B]/10 border border-[#F59E0B]/30 rounded-xl p-6">
              <h4 className="font-merriweather font-bold text-white mb-2">
                Offre spéciale
              </h4>
              <p className="text-white/90 font-lato mb-4">
                Site web + Google Business pour 250€ incluant création, référencement et optimisation mobile.
              </p>
              <p className="text-white/70 font-lato text-sm">
                Offre valable pour les 50 premières demandes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
