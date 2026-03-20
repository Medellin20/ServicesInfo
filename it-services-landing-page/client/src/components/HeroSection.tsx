/**
 * Hero Section Component
 * Design: Approche 3 - Professionnel Élégant
 * - Image de fond avec gradient overlay
 * - Titre principal avec hiérarchie claire
 * - CTA principal avec animation
 * - Texte blanc sur fond sombre (image hero)
 */

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-screen pt-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663442789974/aTsaSUWVD6xjBCyJp2bphr/hero-banner-DbPE3rmicNv5E2fpRLWDPT.webp')",
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A365D]/90 via-[#1A365D]/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 flex flex-col items-start justify-center h-full max-w-4xl">
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Subtitle */}
          <div className="inline-block">
            <span className="text-[#0D9488] font-lato font-semibold text-sm md:text-base tracking-wide uppercase">
              Transformez votre présence digitale
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-white font-merriweather font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
            Nous créons des sites web qui apportent des clients à votre entreprise
          </h1>

          {/* Description */}
          <p className="text-white/90 font-lato text-lg md:text-xl max-w-2xl leading-relaxed">
            Votre entreprise mérite une présence en ligne professionnelle. Augmentez votre visibilité, attirez plus de clients et développez votre activité avec nos solutions digitales complètes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-lato font-semibold text-base px-8 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Créer mon site maintenant
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 font-lato font-semibold text-base px-8 py-6 rounded-lg transition-all duration-300"
              onClick={() => {
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Découvrir nos services
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-white/20">
            <div>
              <p className="text-[#F59E0B] font-merriweather font-bold text-3xl">500+</p>
              <p className="text-white/80 font-lato text-sm">Entreprises satisfaites</p>
            </div>
            <div>
              <p className="text-[#F59E0B] font-merriweather font-bold text-3xl">98%</p>
              <p className="text-white/80 font-lato text-sm">Taux de satisfaction</p>
            </div>
            <div>
              <p className="text-[#F59E0B] font-merriweather font-bold text-3xl">10+</p>
              <p className="text-white/80 font-lato text-sm">Années d'expérience</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
