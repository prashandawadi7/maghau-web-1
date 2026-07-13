"use client";

import { Container } from "@/components/ui/Container";
import { Newsletter } from "@/components/shared/Newsletter";
import { useLocale } from "@/context/LocaleContext";
import { siteConfig } from "@/config/site";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  company: [
    { label: "About Us", href: "#home" },
    { label: "Become a Rider", href: "/rider" },
    { label: "Partner With Us", href: "/partner" },
    { label: "Careers", href: "#contact" },
  ],
  legal: [
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Refund Policy", href: "/legal/refund" },
  ],
};

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: siteConfig.links.facebook || "#" },
  { icon: Instagram, label: "Instagram", href: siteConfig.links.instagram || "#" },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.links.linkedin || "#" },
];

/**
 * Dark footer (using the existing --color-ink token, not a new color) —
 * a common premium pattern (Stripe, Linear, Vercel all close on a dark
 * footer) that reads as more considered than continuing the white
 * background all the way to the bottom of the page.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLocale();

  return (
    <footer id="contact" className="bg-ink text-white">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col items-start justify-between gap-6 py-10 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">Stay in the loop</h3>
            <p className="mt-1 text-sm text-white/60">
              Launch updates and offers, straight to your inbox — no spam.
            </p>
          </div>
          <div className="w-full max-w-sm">
            <Newsletter />
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + contact */}
          <div className="lg:col-span-1">
            <Link href="#home" className="flex items-center gap-2">
              <Image
                src="/brand/maghau-logo-mark.png"
                alt={`${siteConfig.name} logo`}
                width={36}
                height={43}
                className="h-9 w-auto"
              />
              <span className="text-lg font-semibold tracking-tight text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t("nav_footer.company")}</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t("nav_footer.legal")}</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + social */}
          <div>
            <h3 className="text-sm font-semibold text-white">{t("nav_footer.contact")}</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/60">
                <MapPin size={16} className="shrink-0 text-brand-400" />
                {siteConfig.launchCity}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Mail size={16} className="shrink-0 text-brand-400" />
                hello@maghau.com
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Phone size={16} className="shrink-0 text-brand-400" />
                +977 1XX-XXXXXX
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-400"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          © {year} {siteConfig.name}. {t("nav_footer.allRightsReserved")}
        </div>
      </Container>
    </footer>
  );
}
