/**
 * Solution Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Présentation des solutions proposées
 * - Cartes avec badges circulaires numérotées
 * - Alternance texte/image
 */

import { CheckCircle } from "lucide-react";

export default function SolutionSection() {
  const solutions = [
    {
      number: "1",
      title: "Création de site web professionnel",
      description:
        "Un site web moderne, responsive et optimisé pour convertir vos visiteurs en clients. Conçu selon les meilleures pratiques UX/UI.",
      features: [
        "Design professionnel et moderne",
        "Optimisé pour mobile",
        "Rapide et performant",
        "Facile à mettre à jour",
      ],
      emoji: "🌐",
    },
    {
      number: "2",
      title: "Référencement Google & SEO",
      description:
        "Apparaissez en première page de Google pour les recherches pertinentes. Augmentez votre visibilité et attirez des clients qualifiés.",
      features: [
        "Optimisation SEO complète",
        "Google Business Profile",
        "Référencement local",
        "Suivi des performances",
      ],
      emoji: "📈",
    },
    {
      number: "3",
      title: "Gestion des réseaux sociaux",
      description:
        "Créez une présence forte sur Facebook et Instagram. Engagez votre audience et transformez les followers en clients.",
      features: [
        "Création de pages professionnelles",
        "Contenu régulier et engageant",
        "Gestion des messages",
        "Publicités ciblées",
      ],
      emoji: "📱",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-white to-[#F9FAFB]">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-20 text-center mx-auto">
          <div className="inline-block mb-4">
            <span className="text-[#0D9488] font-lato font-semibold text-sm md:text-base tracking-wide uppercase">
              Notre approche
            </span>
          </div>
          <h2 className="font-merriweather font-bold text-[#1A365D] text-3xl md:text-4xl mb-6">
            Nos solutions pour votre succès
          </h2>
          <p className="text-foreground/70 font-lato text-lg">
            Nous vous proposons une approche complète et intégrée pour transformer votre présence digitale.
          </p>
        </div>

        {/* Solutions */}
        <div className="space-y-20">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center animate-in fade-in slide-in-from-bottom-4 duration-700`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                {/* Badge */}
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#1A365D] to-[#0D9488] rounded-full">
                  <span className="text-white font-merriweather font-bold text-xl">
                    {solution.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-merriweather font-bold text-[#1A365D] text-2xl md:text-3xl">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/70 font-lato text-lg leading-relaxed">
                  {solution.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[#0D9488] flex-shrink-0 mt-1" />
                      <span className="text-foreground/80 font-lato">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Placeholder */}
              <div className="flex-1">
                <div className="relative h-80 bg-gradient-to-br from-[#1A365D]/10 to-[#0D9488]/10 rounded-xl border border-border flex items-center justify-center overflow-hidden group">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#0D9488]/5 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-300"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#F59E0B]/5 rounded-full -ml-20 -mb-20 group-hover:scale-110 transition-transform duration-300"></div>
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">{solution.emoji}</div>
                    <p className="text-foreground/60 font-lato text-sm">
                      {index === 0 && "Sites web modernes"}
                      {index === 1 && "Visibilité Google"}
                      {index === 2 && "Réseaux sociaux"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
