/** Site-wide content and configuration */

import posterCctv from "../assets/security-cctv.png";
import posterAccessControl from "../assets/security-access-control.png";

export const SITE = {
  name: "Bufftech Solutions",
  tagline: "Quality Products. Professional Service. Total Protection.",
  phone: "+254 724 544 024",
  phoneHref: "tel:+254724544024",
  whatsappHref:
    "https://wa.me/254724544024?text=Hello%20Bufftech%20Solutions%2C%20I%27d%20like%20a%20free%20quote.",
  location: "Nairobi, Kenya",
};

export const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  title: "Smart Security. Stronger Business.",
  subtitle:
    "End-to-End Enterprise IT Solutions and Advanced Physical Security Systems tailored for Homes, Businesses, and Institutions.",
  primaryCta: { label: "Explore Services", href: "#services" },
  secondaryCta: { label: "Talk to an Expert", href: "#contact" },
};

export const SERVICES = {
  label: "What We Offer",
  title: "Comprehensive IT & Security Services",
  subtitle:
    "From physical surveillance to cloud infrastructure — integrated solutions built for reliability and scale.",
  groups: [
    {
      id: "security",
      category: "Smart Security & Surveillance",
      title: "Advanced Physical Security",
      summary:
        "Discreet, professional-grade surveillance and access systems designed for homes, commercial properties, and institutions.",
      images: [
        {
          src: posterCctv,
          alt: "Bufftech Solutions CCTV security systems for homes, businesses, and institutions in Kenya",
        },
        {
          src: posterAccessControl,
          alt: "Vandal-proof access control terminal with fingerprint, PIN, and card authentication",
        },
      ],
      items: [
        {
          icon: "cctv",
          title: "High-Definition CCTV Solutions",
          description:
            "Homes, Business, and Institution Security with remote viewing, reliable storage, and expert installation.",
        },
        {
          icon: "lock",
          title: "All-in-One Access Control",
          description:
            "Flexible management featuring Card, PIN code, and Fingerprint authentication.",
        },
        {
          icon: "intercom",
          title: "Video Intercom Systems",
          description:
            "Convenient indoor stations and mobile app integration via Hik-Connect/HikCentral.",
        },
        {
          icon: "shield",
          title: "Vandal-Proof Hardware",
          description:
            "Robust IP65 & IK09 rated weather-proof and impact-resistant terminals.",
        },
      ],
    },
    {
      id: "it",
      category: "Enterprise IT Solutions",
      title: "Managed IT & Cloud Computing",
      summary:
        "Modern IT strategy, cloud infrastructure, identity management, and workplace enablement for resilient operations.",
      images: [
        {
          src: "https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=85",
          alt: "African technology professionals collaborating in a modern office workspace",
        },
        {
          src: "https://images.unsplash.com/photo-1679117349740-c46c819d0373?auto=format&fit=crop&w=900&q=85",
          alt: "African businessman in a suit using his phone during a workday in Nairobi",
        },
      ],
      items: [
        {
          icon: "consulting",
          title: "IT Consulting on Enterprise Solutions",
          description: "Strategic advice and roadmaps tailored to business goals.",
        },
        {
          icon: "cloud",
          title: "Cloud Computing",
          description: "Scalable architecture across AWS, Microsoft Azure, and GCP.",
        },
        {
          icon: "microsoft365",
          title: "Microsoft 365 Solutions",
          description:
            "Boost productivity with secure collaboration, email, and workplace tools.",
        },
        {
          icon: "coreview",
          title: "CoreView Administration",
          description:
            "Optimize and secure your Microsoft 365 tenant with advanced governance.",
        },
        {
          icon: "identity",
          title: "Identity & Access Management",
          description: "Secure access control for enterprise infrastructure.",
        },
        {
          icon: "server",
          title: "Digital Modern Workplace & ICT Training",
          description: "Practical training and tools for digital transformation.",
        },
      ],
    },
  ],
};

export const VALUE_PROPOSITION = {
  label: "Why Bufftech Solutions",
  title: "Built on Trust, Delivered with Precision",
  subtitle:
    "We combine deep technical expertise with a commitment to outcomes that matter to your business.",
  items: [
    {
      icon: "expertTeam",
      title: "Expert Team",
      description: "Professional guidance and seamless deployment",
    },
    {
      icon: "provenSolutions",
      title: "Proven Solutions",
      description: "Reliable, field-tested systems",
    },
    {
      icon: "fastResponse",
      title: "Fast Response",
      description: "Dedicated support when you need it quickly",
    },
    {
      icon: "measurableResults",
      title: "Measurable Results",
      description: "Transforming and powering your business efficiently",
    },
  ],
};

export const ABOUT = {
  label: "About Us",
  title: "Your Partner in Security & Technology",
  description:
    "Bufftech Solutions delivers integrated IT and physical security services across Nairobi and beyond. We work with homes, businesses, and institutions to design, deploy, and support systems that protect assets and accelerate growth.",
  stats: [
    { value: "10+", label: "Years Experience" },
    { value: "100+", label: "Projects Delivered" },
    { value: "24/7", label: "Support Available" },
    { value: "100%", label: "Client Focused" },
  ],
};

export const TESTIMONIALS = {
  label: "What Our Clients Say",
  title: "Trusted by Homes, Businesses, and Institutions across Kenya.",
  subtitle:
    "Clients choose Bufftech Solutions for practical guidance, careful installation, and dependable support after deployment.",
  items: [
    {
      quote:
        "Bufftech handled our CCTV upgrade with excellent planning and a very clean installation. The remote viewing setup has made our daily operations much easier to monitor.",
      name: "Grace Wanjiru",
      role: "Operations Manager, Nairobi Logistics Hub",
    },
    {
      quote:
        "The team installed access control and intercom systems for our home with minimal disruption. Everything was explained clearly and the finish looks professional.",
      name: "Peter Mwangi",
      role: "Homeowner, Runda Estate",
    },
    {
      quote:
        "Their cloud migration support was structured, secure, and well communicated. We improved tenant visibility without slowing down our internal teams.",
      name: "Amina Patel",
      role: "Head of IT, Tier-1 Financial Institution",
    },
  ],
};

export const FOOTER = {
  description:
    "From enterprise cloud infrastructure to advanced surveillance systems — we provide end-to-end solutions that keep your business secure and running at peak performance.",
  whatsappLabel: "Chat on WhatsApp for a Free Quote",
  copyright: "© 2026 Bufftech Solutions. All rights reserved.",
};
