/**
 * Services Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Présentation détaillée des services
 * - Cartes avec icônes et descriptions
 * - Grille responsive
 */

import { Code, Search, Share2, ShoppingCart, Zap, BarChart3 } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Code,
      title: "Création de site web",
      description: "Sites vitrines, e-commerce, landing pages. Tous les types de sites web professionnels.",
      items: [
        "Site vitrine professionnel",
        "Site e-commerce complet",
        "Refonte de site existant",
        "Landing pages optimisées",
      ],
    },
    {
      icon: Search,
      title: "SEO & Google Business",
      description: "Apparaissez en première page de Google et dominez votre marché local.",
      items: [
        "Optimisation SEO complète",
        "Google Business Profile",
        "Référencement local",
        "Amélioration Google Maps",
      ],
    },
    {
      icon: Share2,
      title: "Réseaux sociaux",
      description: "Créez une communauté engagée et transformez vos followers en clients.",
      items: [
        "Pages Facebook & Instagram",
        "Contenu régulier",
        "Gestion des messages",
        "Publicités ciblées",
      ],
    },
    {
      icon: ShoppingCart,
      title: "E-commerce",
      description: "Boutique en ligne complète avec paiement sécurisé et gestion des produits.",
      items: [
        "Boutique e-commerce",
        "Gestion des produits",
        "Paiement en ligne",
        "Systèmes de livraison",
      ],
    },
    {
      icon: Zap,
      title: "Automatisation",
      description: "Chatbots, formulaires, réservations. Automatisez votre business.",
      items: [
        "Chatbot WhatsApp/Messenger",
        "Formulaires automatisés",
        "Systèmes de réservation",
        "CRM pour clients",
      ],
    },
    {
      icon: BarChart3,
      title: "Marketing digital",
      description: "Stratégies complètes pour attirer, convertir et fidéliser vos clients.",
      items: [
        "Emails automatiques",
        "Campagnes marketing",
        "Suivi des performances",
        "Optimisation conversions",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-12 bg-gradient-to-b from-[#1A365D] to-[#0D9488] rounded-full"></div>
            <h2 className="font-merriweather font-bold text-[#1A365D] text-3xl md:text-4xl">
              Nos services
            </h2>
          </div>
          <p className="text-foreground/70 font-lato text-lg">
            Une gamme complète de services pour transformer votre présence digitale et développer votre activité.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white border border-border rounded-xl hover:border-[#0D9488] transition-all duration-300 hover:shadow-xl hover:shadow-[#0D9488]/10 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Top Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1A365D] to-[#0D9488] rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Icon */}
                <div className="mb-6 inline-block p-4 bg-[#F1F5F9] rounded-lg group-hover:bg-[#0D9488] transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#1A365D] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="font-merriweather font-bold text-[#1A365D] text-xl mb-3 group-hover:text-[#0D9488] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/70 font-lato text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Items List */}
                <ul className="space-y-2">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#0D9488] rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-foreground/60 font-lato text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#1A365D]/5 to-[#0D9488]/5 border border-border rounded-xl text-center">
          <p className="font-lato text-foreground/80 mb-4">
            Vous ne trouvez pas exactement ce que vous cherchez ?
          </p>
          <p className="font-merriweather font-bold text-[#1A365D] text-lg">
            Contactez-nous pour une solution personnalisée
          </p>
        </div>
      </div>
    </section>
  );
}
