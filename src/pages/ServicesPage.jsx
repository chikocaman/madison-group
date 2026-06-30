import React from "react";
import { Target, Lightbulb, Shield, Users, Wrench, GraduationCap } from "lucide-react";
import HeroSection from "../components/HeroSection";
import servicesHero from "../assets/images/services-hero.jpg";
import businessSolutions from "../assets/images/services/business-solutions.png";
import technologyServices from "../assets/images/services/technology-services.png";
import facilityManagement from "../assets/images/services/facility-management.png";
import humanCapital from "../assets/images/services/human-capital.png";
import securityServices from "../assets/images/services/security-services.png";
import education from "../assets/images/services/education-services.webp";

export default function ServicesPage() {
  const serviceCategories = [
    {
      title: "Business Solutions",
      icon: <Target size={48} />,
      image: businessSolutions,
      services: [
        "Debt Collection Services",
        "Business Advisory Services",
        "Business Process Outsourcing"
      ],
    },
    {
      title: "Technology Services",
      icon: <Lightbulb size={48} />,
      image: technologyServices,
      services: [
        "Software Development & Solutions",
        "Website Design & Hosting",
        "Database Design",
        "Fleet Management & GPS Tracking",
        "ICT Support & Training",
        "Graphic Design & Branding"
      ],
    },
    {
      title: "Facility Management",
      icon: <Wrench size={48} />,
      image: facilityManagement,
      services: [
        "Office & Commercial Cleaning",
        "Residential Cleaning",
        "Facade Cleaning",
        "Carpet Care & Steam Extraction",
        "Fumigation & Pest Control",
        "Waste Collection & Evacuation",
        "Floor Care & Maintenance"
      ],
    },
    {
      title: "Security Services",
      icon: <Shield size={48} />,
      image: securityServices,
      services: [
        "Security Officers & Guarding",
        "Access Control",
        "CCTV Surveillance",
        "Retail Security",
        "Banking Security",
        "Event Security",
        "Mobile Security Patrols"
      ],
    },
    {
      title: "Human Capital",
      icon: <Users size={48} />,
      image: humanCapital,
      services: [
        "Talent Acquisition & Recruitment",
        "HR Management Outsourcing",
        "Payroll Administration",
        "Contract Management",
        "Employee Training & Development"
      ],
    },
    {
      title: "Education",
      icon: <GraduationCap size={48} />,
      image: education,
      services: [
        "Exploits University",
        "Higher Education Programs",
        "Professional Development"
      ],
    },
  ];

  return (
    <>
      <HeroSection
        title="OUR SERVICES"
        description="Ours is an innovative family that is driven by a holistic understanding of the consequences of our business dealings."
        imageUrl={servicesHero}
        overlay="accent"
        align="center"
      />

      <section className="services-container">
        <div className="services-wrapper">
          {serviceCategories.map((category, index) => (
            <div key={index} className="service-card">
              <div className="service-image">
                <img src={category.image} alt={category.title} loading="lazy" />
              </div>
              <div className="service-content">
                <div className="service-icon">{category.icon}</div>
                <h3 className="service-title">{category.title}</h3>
                <ul className="service-list">
                  {category.services.map((service, idx) => (
                    <li key={idx}>{service}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}