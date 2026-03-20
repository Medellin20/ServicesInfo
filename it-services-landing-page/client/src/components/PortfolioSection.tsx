/**
 * Portfolio Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Showcase de projets réalisés
 * - Avant/Après et témoignages
 */

import { Star } from "lucide-react";

export default function PortfolioSection() {
  const projects = [
    {
      name: "Lisa's Pet Grooming",
      category: "Salon de toilettage",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663442789974/aTsaSUWVD6xjBCyJp2bphr/portfolio-showcase-DVdXfGyvZBdUYn3n65iKCP.webp",
      results: [
        "Augmentation du trafic : +150%",
        "Réservations en ligne : +200%",
        "Classement Google : Position #1",
      ],
    },
    {
      name: "Restaurant Le Gourmet",
      category: "Restaurant",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663442789974/aTsaSUWVD6xjBCyJp2bphr/portfolio-showcase-DVdXfGyvZBdUYn3n65iKCP.webp",
      results: [
        "Visibilité locale : +300%",
        "Commandes en ligne : +250%",
        "Avis Google : 4.8/5",
      ],
    },
    {
      name: "Pharmacie Santé Plus",
      category: "Pharmacie",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663442789974/aTsaSUWVD6xjBCyJp2bphr/portfolio-showcase-DVdXfGyvZBdUYn3n65iKCP.webp",
      results: [
        "Clients locaux : +180%",
        "Consultations en ligne : +120%",
        "Confiance établie",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Marie Dupont",
      role: "Propriétaire - Salon de coiffure",
      text: "Avant, je n'avais pas de site web. Maintenant, 60% de mes clients me trouvent sur Google. Mon chiffre d'affaires a augmenté de 40%.",
      rating: 5,
    },
    {
      name: "Jean Martin",
      role: "Gérant - Restaurant",
      text: "L'équipe a créé un site magnifique et facile à utiliser. Les commandes en ligne ont explosé. Je recommande vivement !",
      rating: 5,
    },
    {
      name: "Sophie Bernard",
      role: "Directrice - Cabinet médical",
      text: "Nos patients trouvent facilement nos horaires et peuvent prendre rendez-vous en ligne. C'est un gain de temps énorme.",
      rating: 5,
    },
  ];

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-gradient-to-b from-white to-[#F9FAFB]">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-12 bg-gradient-to-b from-[#1A365D] to-[#0D9488] rounded-full"></div>
            <h2 className="font-merriweather font-bold text-[#1A365D] text-3xl md:text-4xl">
              Nos réalisations
            </h2>
          </div>
          <p className="text-foreground/70 font-lato text-lg">
            Découvrez les projets que nous avons menés à bien et les résultats concrets obtenus.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-border hover:border-[#0D9488] transition-all duration-300 hover:shadow-lg hover:shadow-[#0D9488]/10 animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A365D]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6 bg-white">
                <p className="text-[#0D9488] font-lato font-semibold text-sm mb-2">
                  {project.category}
                </p>
                <h3 className="font-merriweather font-bold text-[#1A365D] text-lg mb-4">
                  {project.name}
                </h3>

                {/* Results */}
                <ul className="space-y-2">
                  {project.results.map((result, resultIndex) => (
                    <li key={resultIndex} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-foreground/70 font-lato text-sm">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <h3 className="font-merriweather font-bold text-[#1A365D] text-2xl md:text-3xl mb-12 text-center">
            Ce que disent nos clients
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-white border border-border rounded-xl hover:border-[#0D9488] transition-all duration-300 hover:shadow-lg hover:shadow-[#0D9488]/10 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-foreground/80 font-lato italic mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <p className="font-merriweather font-bold text-[#1A365D]">
                    {testimonial.name}
                  </p>
                  <p className="text-foreground/60 font-lato text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 p-8 bg-gradient-to-r from-[#1A365D]/5 to-[#0D9488]/5 border border-border rounded-xl">
          <div className="text-center">
            <p className="text-[#F59E0B] font-merriweather font-bold text-4xl mb-2">
              500+
            </p>
            <p className="text-foreground/70 font-lato">Projets réalisés</p>
          </div>
          <div className="text-center">
            <p className="text-[#F59E0B] font-merriweather font-bold text-4xl mb-2">
              98%
            </p>
            <p className="text-foreground/70 font-lato">Satisfaction clients</p>
          </div>
          <div className="text-center">
            <p className="text-[#F59E0B] font-merriweather font-bold text-4xl mb-2">
              10+
            </p>
            <p className="text-foreground/70 font-lato">Années d'expérience</p>
          </div>
          <div className="text-center">
            <p className="text-[#F59E0B] font-merriweather font-bold text-4xl mb-2">
              24/7
            </p>
            <p className="text-foreground/70 font-lato">Support client</p>
          </div>
        </div>
      </div>
    </section>
  );
}
