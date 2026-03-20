/**
 * Problem Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Présentation des problèmes rencontrés par les entreprises
 * - Ligne verticale colorée à gauche
 * - Cartes avec icônes et descriptions
 */

import { AlertCircle, TrendingDown, Users } from "lucide-react";

export default function ProblemSection() {
  const problems = [
    {
      icon: AlertCircle,
      title: "L'entreprise n'apparaît pas sur Google",
      description:
        "Sans présence en ligne, vos clients potentiels ne vous trouvent pas. Vous perdez des opportunités chaque jour.",
    },
    {
      icon: TrendingDown,
      title: "Perte de clients potentiels",
      description:
        "Vos concurrents captent les clients que vous auriez pu avoir. Votre chiffre d'affaires stagne.",
    },
    {
      icon: Users,
      title: "Les concurrents sont déjà en ligne",
      description:
        "Pendant que vous hésitez, vos concurrents construisent leur empire digital et gagnent vos clients.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-12 bg-gradient-to-b from-[#1A365D] to-[#0D9488] rounded-full"></div>
            <h2 className="font-merriweather font-bold text-[#1A365D] text-3xl md:text-4xl">
              Vos défis actuels
            </h2>
          </div>
          <p className="text-foreground/70 font-lato text-lg">
            De nombreuses entreprises font face aux mêmes obstacles. Reconnaissez-vous votre situation ?
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-br from-[#F9FAFB] to-white border border-border rounded-xl transition-all duration-300 hover:shadow-lg hover:border-[#0D9488]"
              >
                {/* Left Border */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#1A365D] to-[#0D9488] rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Icon */}
                <div className="mb-6 inline-block p-4 bg-[#F1F5F9] rounded-lg group-hover:bg-[#0D9488] transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#1A365D] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="font-merriweather font-bold text-[#1A365D] text-xl mb-3">
                  {problem.title}
                </h3>
                <p className="text-foreground/70 font-lato leading-relaxed">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#F1F5F9] to-[#F9FAFB] border border-border rounded-xl">
          <p className="font-lato text-center text-foreground/80 text-lg">
            <span className="font-semibold text-[#1A365D]">Bonne nouvelle :</span> Ces problèmes ont une solution. Et nous sommes là pour vous aider à les résoudre.
          </p>
        </div>
      </div>
    </section>
  );
}
