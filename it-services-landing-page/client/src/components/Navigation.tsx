/**
 * Navigation Component
 * Design: Approche 3 - Professionnel Élégant
 * - Barre de navigation fixe avec bleu marine (#1A365D)
 * - Logo à gauche, liens de navigation au centre, CTA à droite
 * - Transitions fluides au hover
 */

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Tarifs", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-border">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1A365D] to-[#0D9488] rounded-lg flex items-center justify-center">
            <span className="text-white font-merriweather font-bold text-lg">IT</span>
          </div>
          <span className="font-merriweather font-bold text-xl text-[#1A365D] hidden sm:inline">
            Services IT
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-foreground hover:text-[#0D9488] transition-colors duration-300 font-lato font-medium text-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Button
            className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-lato font-semibold transition-all duration-300 transform hover:scale-105"
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Devis Gratuit
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-foreground" />
          ) : (
            <Menu className="w-6 h-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border animate-in fade-in slide-in-from-top-2">
          <div className="container py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-foreground hover:text-[#0D9488] transition-colors py-2 font-lato font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-lato font-semibold mt-4"
              onClick={() => {
                setIsOpen(false);
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Devis Gratuit
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
