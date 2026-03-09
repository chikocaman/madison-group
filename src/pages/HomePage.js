// Fixed HomePage with proper header spacing
import React, { useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import SubsidiaryCard from "../components/SubsidiaryCard";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import rivertonImg from "../assets/images/riverton.webp";
import homeHero from "../assets/images/home-hero.png";
import cleaningImg from "../assets/images/cleaning.jpg";
import securityImg from "../assets/images/security.jpg";
import ictImg from "../assets/images/ict.jpg";
import hrImg from "../assets/images/hr.jpg";
import exploitsImg from "../assets/images/exploits.jpg";
import debtImg from "../assets/images/debt.jpg";
import aboutSection from "../assets/images/about-section.jpg";

// =============================
// Enhanced SEO Hook
// =============================
const useSEO = ({ 
  title, 
  description, 
  keywords, 
  structuredData, 
  url, 
  image,
  canonical,
  noindex = false 
}) => {
  useEffect(() => {
    // Set document title
    document.title = title;

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    const setPropMeta = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    // Basic meta tags
    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("robots", noindex ? "noindex, nofollow" : "index, follow");
    setMeta("viewport", "width=device-width, initial-scale=1.0");

    // Canonical URL
    let canonicalLink = document.querySelector("link[rel='canonical']");
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical || url;

    // Open Graph Meta Tags
    setPropMeta("og:title", title);
    setPropMeta("og:description", description);
    setPropMeta("og:image", image);
    setPropMeta("og:url", url);
    setPropMeta("og:type", "website");
    setPropMeta("og:site_name", "Madison Holdings");
    setPropMeta("og:locale", "en_MW");

    // Twitter Card Meta Tags
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);
    setMeta("twitter:site", "@madisonholdings");

    // Additional SEO Meta Tags
    setMeta("author", "Madison Holdings");
    setMeta("theme-color", "#1a365d");
    setPropMeta("business:contact_data:country_name", "Malawi");
    setPropMeta("business:contact_data:region", "Lilongwe");

    // Remove existing structured data
    const existingScript = document.getElementById("structured-data");
    if (existingScript) existingScript.remove();

    // Add new structured data
    if (structuredData) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "structured-data";
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    // Cleanup function
    return () => {
      if (existingScript && existingScript.parentNode) {
        existingScript.parentNode.removeChild(existingScript);
      }
    };
  }, [title, description, keywords, structuredData, url, image, canonical, noindex]);
};

// =============================
// Main HomePage Component
// =============================
export default function HomePage({ navigateTo }) {
  const heroRef = useRef(null);
  const statsRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  // =============================
  // ENHANCED SEO CONFIG
  // =============================
  const seoConfig = {
    title: "Madison Holdings - Leading Business Solutions Provider in Malawi",
    description: "Professional cleaning, security, ICT, HR, education and FMCG services across Malawi. Trusted business solutions since 2007. Contact us today!",
    keywords: "business solutions Malawi, cleaning services Malawi, security services Malawi, ICT solutions Malawi, HR services Malawi, Exploits University, Riverton Dairy, Aspen Cleaning, Aspen Security, Madison Recruitment",
    url: typeof window !== "undefined" ? window.location.href : "https://madisonholdings.mw",
    image: "https://madisonholdings.mw" + homeHero,
    canonical: "https://madisonholdings.mw",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://madisonholdings.mw#organization",
      name: "Madison Holdings Limited",
      url: "https://madisonmw.com",
      logo: "https://madisonholdings.mw/logo.png",
      description: "Leading business solutions provider offering professional cleaning, security, ICT, HR, FMCG and education services across Malawi.",
      foundingDate: "2008",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Area 14, City Centre",
        addressLocality: "Lilongwe",
        addressCountry: "MW",
        postalCode: "0000"
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+265-1-774-488",
        contactType: "customer service",
        email: "info@madisonholdings.mw",
        areaServed: "MW",
        availableLanguage: ["en"]
      },
      sameAs: [
        "https://www.facebook.com/madisonholdingsmw",
        "https://www.linkedin.com/company/madison-holdings-mw",
        "https://twitter.com/madisongroup"
      ],
      makesOffer: [
        {
          "@type": "Service",
          name: "Cleaning Services",
          description: "Professional residential and commercial cleaning services"
        },
        {
          "@type": "Service",
          name: "Security Services",
          description: "24/7 security guard services and protection solutions"
        },
        {
          "@type": "Service", 
          name: "ICT Solutions",
          description: "IT support, networking and software development services"
        },
        {
          "@type": "Service",
          name: "HR Services",
          description: "Recruitment, payroll and human resources management"
        }
      ]
    }
  };

  useSEO(seoConfig);

  // =============================
  // Additional Local Business Structured Data
  // =============================
  useEffect(() => {
    const localBusinessData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Madison Holdings Limited",
      description: "Leading provider of business solutions including cleaning, security, ICT and HR services in Malawi.",
      url: "https://madisonholdings.mw",
      telephone: "+265-1-774-488",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Area 14, City Centre",
        addressLocality: "Lilongwe",
        addressRegion: "Central Region",
        addressCountry: "MW",
        postalCode: "0000"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "-13.9626",
        longitude: "33.7741"
      },
      openingHours: "Mo-Fr 08:00-17:00",
      areaServed: "Malawi",
      knowssAbout: [
        "Cleaning Services",
        "Security Services", 
        "ICT Solutions",
        "HR Services",
        "Education",
        "FMCG"
      ]
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "local-business-data";
    script.text = JSON.stringify(localBusinessData);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  // =============================
  // Data
  // =============================
  const subsidiaries = [
    {
      title: "Aspen Cleaning",
      tag: "Cleaning Services",
      description: "Professional residential and commercial cleaning in Malawi.",
      image: cleaningImg,
      url: "https://aspenmw.com",
      stats: { clients: "250+", satisfaction: "98%" },
    },
    {
      title: "Aspen Security",
      tag: "Security Services", 
      description: "Trusted security guards and 24/7 protection across Malawi.",
      image: securityImg,
      url: "https://aspenmw.com",
      stats: { officers: "150+", coverage: "24/7" },
    },
    {
      title: "Aspen ICT",
      tag: "Technology Solutions",
      description: "IT support, networking and software development.",
      image: ictImg,
      url: "https://aspenmw.com", 
      stats: { projects: "100+", uptime: "99.9%" },
    },
    {
      title: "Madison Recruitment & Payroll",
      tag: "Human Resources",
      description: "HR, payroll and recruitment services across Malawi.",
      image: hrImg,
      url: "https://jobs.madisonmw.com/",
      stats: { placements: "500+", payroll: "1000+" },
    },
    {
      title: "Exploits University",
      tag: "Education",
      description: "Accredited university offering diverse programs.",
      image: exploitsImg,
      url: "https://exploitsmw.com/",
      stats: { students: "2000+", programs: "15+" },
    },
    {
      title: "Riverton Dairy", 
      tag: "FMCG & Dairy",
      description: "Quality yoghurt and dairy products.",
      image: rivertonImg,
      url: "https://rivertonmw.com",
      stats: { products: "20+", outlets: "50+" },
    },
    {
      title: "Debt Collection Services",
      tag: "Financial Services",
      description: "Effective business debt recovery solutions.",
      image: debtImg,
      url: "https://jobs.madisonmw.com/",
      stats: { recovery: "85%", clients: "100+" },
    },
  ];

  const stats = [
    { number: "4", label: "Subsidiaries", suffix: "+" },
    { number: "15", label: "Years Experience", suffix: "+" },
    { number: "99", label: "Client Satisfaction", suffix: "%" },
    { number: "99", label: "Outsourced Business", suffix: "%" },
    { number: "99", label: "Recruitment Options", suffix: "%" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const statVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: { delay: i * 0.1, type: "spring", stiffness: 100 },
    }),
  };

  // =============================
  // JSX with Fixed Header Spacing
  // =============================
  return (
    <>
      {/* HERO SECTION with proper header spacing */}
      <motion.section 
        ref={heroRef} 
        className="hero" 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.8 }}
        aria-labelledby="main-heading"
        style={{ paddingTop: '80px' }} // Added padding to prevent hiding behind header
      >
        <div className="hero-bg-container">
          <motion.div 
            className="hero-bg" 
            style={{ scale, backgroundImage: `url(${homeHero})` }} 
            aria-label="Madison Holdings professional business team providing services across Malawi"
          />
        </div>

        <motion.div className="hero-content" style={{ opacity }}>
          <motion.h1 
            id="main-heading"
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
            style={{ marginTop: '2rem' }} // Extra margin for visibility
          >
            MADISON GROUP
          </motion.h1>

          <motion.p 
            className="hero-subtitle" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8 }}
          >
            Leading provider of Cleaning, Security, ICT and HR solutions in Malawi since 2007.
          </motion.p>

          <motion.button 
            className="hero-cta" 
            onClick={() => navigateTo("contact")}
            aria-label="Contact Madison Holdings for business solutions"
          >
            Partner With Us
          </motion.button>
        </motion.div>
      </motion.section>

      {/* STATS SECTION */}
      <motion.section 
        ref={statsRef} 
        className="stats-section" 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="visible"
        aria-labelledby="stats-heading"
        style={{ paddingTop: '2rem' }} // Added padding
      >
        <h2 id="stats-heading" className="sr-only">Madison Holdings Business Statistics</h2>
        <div className="stats-container">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="stat-item" 
              variants={statVariants} 
              custom={index}
            >
              <div className="stat-number">
                {stat.number}
                <span>{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ABOUT SECTION */}
      <motion.section 
        className="about-section" 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="visible"
        aria-labelledby="about-heading"
        style={{ paddingTop: '3rem' }} // Added padding
      >
        <div className="about-content">
          <motion.div className="about-text" variants={itemVariants}>
            <h2 id="about-heading">About Madison Holdings Malawi</h2>
            <p>
              Madison Group provides top-tier cleaning, security, HR, ICT and FMCG solutions 
              across Malawi. With over 15 years of experience, we are trusted by businesses nationwide.
            </p>
            <p>
              Since 2008, we have built a legacy of trust, professionalism and innovation in 
              the Malawian business landscape.
            </p>
          </motion.div>

          <motion.div className="about-image" variants={itemVariants}>
            <img 
              src={aboutSection} 
              alt="Madison Holdings management team discussing business strategies in Lilongwe office" 
              loading="lazy"
              width={600}
              height={400}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* SUBSIDIARIES SECTION */}
      <motion.section 
        className="subsidiaries-section" 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="visible"
        aria-labelledby="subsidiaries-heading"
        style={{ paddingTop: '3rem' }} // Added padding
      >
        <motion.div className="section-header" variants={itemVariants}>
          <h2 id="subsidiaries-heading">Our Subsidiaries & Services</h2>
          <p>Comprehensive business solutions across multiple industries in Malawi</p>
        </motion.div>

        <motion.div className="subsidiaries-grid" variants={containerVariants}>
          <AnimatePresence>
            {subsidiaries.map((sub, index) => (
              <SubsidiaryCard key={index} {...sub} />
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.section>

      {/* CTA SECTION */}
      <motion.section 
        className="cta-section" 
        initial={{ opacity: 0, y: 50 }} 
        whileInView={{ opacity: 1, y: 0 }}
        aria-labelledby="cta-heading"
        style={{ paddingTop: '3rem' }} // Added padding
      >
        <div className="cta-content">
          <motion.h2 id="cta-heading">Ready to Transform Your Business in Malawi?</motion.h2>
          <motion.p>
            Contact Madison Holdings today for proven business solutions that deliver measurable results 
            and drive growth for your organization.
          </motion.p>

          <div className="cta-buttons">
            <motion.button 
              className="btn-primary" 
              onClick={() => navigateTo("contact")}
              aria-label="Get started with Madison Holdings business solutions"
            >
              Get Started
            </motion.button>
            <motion.button 
              className="btn-secondary" 
              onClick={() => navigateTo("services")}
              aria-label="Explore all Madison Holdings services"
            >
              Explore Services
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Hidden structured data for breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://madisonholdings.mw"
              }
            ]
          })
        }}
      />

      <style jsx>{`
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
        
        /* Additional spacing for mobile */
        @media (max-width: 768px) {
          .hero {
            padding-top: 70px !important;
          }
        }
      `}</style>
    </>
  );
}