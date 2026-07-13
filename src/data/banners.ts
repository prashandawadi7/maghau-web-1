export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  bg: string; // gradient background for the placeholder banner
}

export const banners: Banner[] = [
  {
    id: "b1",
    title: "Groceries in 15 minutes",
    subtitle: "Your weekly shop, delivered before the kettle boils.",
    ctaLabel: "Shop Groceries",
    href: "#categories",
    bg: "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
  },
  {
    id: "b2",
    title: "Fresh produce, daily",
    subtitle: "Hand-picked fruits & vegetables from local farms.",
    ctaLabel: "Shop Fresh",
    href: "#categories",
    bg: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
  },
  {
    id: "b3",
    title: "Baby care essentials",
    subtitle: "Everything for little ones, restocked overnight.",
    ctaLabel: "Shop Baby Care",
    href: "#categories",
    bg: "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
  },
];
