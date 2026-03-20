/**
 * Footer Component
 * Design: Approche 3 - Professionnel Élégant
 * - Navigation footer
 * - Informations légales
 * - Réseaux sociaux
 */

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: [
      { label: "Création de site web", href: "#services" },
      { label: "SEO & Google Business", href: "#services" },
      { label: "Réseaux sociaux", href: "#services" },
      { label: "E-commerce", href: "#services" },
    ],
    Entreprise: [
      { label: "À propos", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Carrières", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
    Légal: [
      { label: "Conditions d'utilisation", href: "#" },
      { label: "Politique de confidentialité", href: "#" },
      { label: "Mentions légales", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-[#1A365D] text-white">
      {/* Main Footer */}
      <div className="container py-16 md:py-20">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F59E0B] to-[#0D9488] rounded-lg flex items-center justify-center">
                <span className="text-white font-merriweather font-bold text-lg">IT</span>
              </div>
              <span className="font-merriweather font-bold text-xl">Services IT</span>
            </div>
            <p className="text-white/70 font-lato text-sm leading-relaxed mb-6">
              Transformez votre présence digitale et développez votre activité avec nos solutions complètes.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 hover:bg-[#0D9488] rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-merriweather font-bold text-lg mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-[#F59E0B] font-lato text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Bottom Info */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="font-lato font-semibold text-sm text-white/80 mb-2">
                Email
              </p>
              <p className="font-lato text-white/70">contact@services-it.fr</p>
            </div>
            <div>
              <p className="font-lato font-semibold text-sm text-white/80 mb-2">
                Téléphone
              </p>
              <p className="font-lato text-white/70">+33 1 XX XX XX XX</p>
            </div>
            <div>
              <p className="font-lato font-semibold text-sm text-white/80 mb-2">
                Localisation
              </p>
              <p className="font-lato text-white/70">Paris, France</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
            <p className="font-lato text-sm text-white/60">
              © {currentYear} Services IT. Tous droits réservés.
            </p>
            <p className="font-lato text-sm text-white/60 mt-4 md:mt-0">
              Conçu avec passion pour votre succès digital
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
