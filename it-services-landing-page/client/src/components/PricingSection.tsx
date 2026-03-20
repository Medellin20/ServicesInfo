/**
 * Pricing Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Présentation des offres commerciales
 * - Cartes de prix avec badges
 * - Mise en avant de l'offre principale
 */

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Pack Starter",
      price: "300",
      description: "Parfait pour débuter",
      badge: null,
      features: [
        "Site web 5 pages",
        "Design professionnel",
        "Optimisation mobile",
        "Référencement Google",
        "Email professionnel",
        "Support 5 jours/semaine",
      ],
      cta: "Choisir ce plan",
      highlighted: false,
    },
    {
      name: "Pack Business",
      price: "600",
      description: "Notre offre la plus populaire",
      badge: "Recommandé",
      features: [
        "Site web professionnel",
        "Google Business optimisé",
        "SEO avancé",
        "Optimisation mobile",
        "Email professionnel",
        "Maintenance mensuelle",
        "Support prioritaire",
        "Suivi des performances",
      ],
      cta: "Commencer maintenant",
      highlighted: true,
    },
    {
      name: "Pack Premium",
      price: "1200",
      description: "Pour une croissance maximale",
      badge: null,
      features: [
        "Site web sur mesure",
        "SEO avancé + marketing",
        "Gestion réseaux sociaux",
        "Optimisation mobile",
        "E-commerce intégré",
        "Maintenance complète",
        "Support 24/7",
        "Campagnes marketing",
        "Chatbot IA",
      ],
      cta: "Devenir premium",
      highlighted: false,
    },
  ];

  const addOns = [
    { name: "Maintenance mensuelle", price: "99" },
    { name: "Gestion réseaux sociaux", price: "199" },
    { name: "Email marketing", price: "149" },
    { name: "Hébergement sécurisé", price: "79" },
    { name: "Sauvegardes automatiques", price: "49" },
    { name: "Support prioritaire", price: "99" },
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-1 h-12 bg-gradient-to-b from-[#1A365D] to-[#0D9488] rounded-full"></div>
            <h2 className="font-merriweather font-bold text-[#1A365D] text-3xl md:text-4xl">
              Nos tarifs
            </h2>
            <div className="w-1 h-12 bg-gradient-to-b from-[#0D9488] to-[#1A365D] rounded-full"></div>
          </div>
          <p className="text-foreground/70 font-lato text-lg">
            Des solutions adaptées à tous les budgets. Tous les prix incluent support et mises à jour.
          </p>
        </div>

        {/* Background Image */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663442789974/aTsaSUWVD6xjBCyJp2bphr/pricing-background-67ARHAQJQGEkC5FBd8vkcd.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 relative z-10">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-xl border transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 ${
                plan.highlighted
                  ? "border-[#0D9488] shadow-2xl shadow-[#0D9488]/20 scale-105 md:scale-110"
                  : "border-border hover:border-[#0D9488] hover:shadow-lg hover:shadow-[#0D9488]/10"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <span className="bg-gradient-to-r from-[#1A365D] to-[#0D9488] text-white px-4 py-1 rounded-full font-lato font-semibold text-sm">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className={`p-8 ${plan.highlighted ? "bg-gradient-to-br from-[#F9FAFB] to-white" : "bg-white"}`}>
                {/* Plan Name */}
                <h3 className="font-merriweather font-bold text-[#1A365D] text-2xl mb-2">
                  {plan.name}
                </h3>
                <p className="text-foreground/60 font-lato text-sm mb-6">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-5xl font-merriweather font-bold text-[#1A365D]">
                    {plan.price}€
                  </span>
                  <span className="text-foreground/60 font-lato ml-2">HT</span>
                </div>

                {/* CTA Button */}
                <Button
                  className={`w-full mb-8 font-lato font-semibold transition-all duration-300 ${
                    plan.highlighted
                      ? "bg-[#F59E0B] hover:bg-[#D97706] text-white"
                      : "bg-[#1A365D] hover:bg-[#0D9488] text-white"
                  }`}
                  onClick={() => {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {plan.cta}
                </Button>

                {/* Features */}
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#0D9488] flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80 font-lato text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="relative z-10">
          <h3 className="font-merriweather font-bold text-[#1A365D] text-2xl mb-8 text-center">
            Services complémentaires
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-br from-[#F9FAFB] to-white border border-border rounded-lg hover:border-[#0D9488] transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-lato text-foreground/80">{addon.name}</span>
                  <span className="font-merriweather font-bold text-[#0D9488]">
                    {addon.price}€/mois
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#1A365D]/5 to-[#0D9488]/5 border border-border rounded-xl text-center relative z-10">
          <p className="font-lato text-foreground/80 mb-4">
            Vous cherchez une solution personnalisée ?
          </p>
          <p className="font-merriweather font-bold text-[#1A365D] text-lg">
            Contactez-nous pour un devis sur mesure
          </p>
        </div>
      </div>
    </section>
  );
}
