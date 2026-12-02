import { useEffect } from "react";

interface StructuredDataProps {
  type?: "Organization" | "LocalBusiness";
}

const StructuredData = ({ type = "Organization" }: StructuredDataProps) => {
  useEffect(() => {
    const siteUrl =
      typeof window !== "undefined" && window.location.origin.includes("http")
        ? window.location.origin
        : "https://www.brandyatra.online";

    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": type,
      name: "Brandयात्रा",
      alternateName: "Brand Yatra",
      url: siteUrl,
      logo: `${siteUrl}/brandyatra-logo.png`,
      image: `${siteUrl}/brandyatra-logo.png`,
      description:
        "Digital growth and creative technology studio specializing in website development, SEO & search visibility, brand marketing, creative design, and AI workflow automation.",
      foundingDate: "2024",
      founders: [
        { "@type": "Person", name: "Saurav Jha", jobTitle: "Founder" },
        { "@type": "Person", name: "Shruti Choudhary", jobTitle: "Co-Founder" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello.brandyatra@gmail.com",
        contactType: "Customer Service",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: ["https://www.instagram.com/brandyatraa?cplk=anFkdWRodnE3ZG95"],
      areaServed: { "@type": "Country", name: "India" },
    };

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Brandयात्रा",
      alternateName: ["Brand Yatra", "brandyatra.online"],
      url: siteUrl,
    };

    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Digital Growth & Web Development Services",
      provider: { "@type": "Organization", name: "Brandयात्रा" },
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Brand Yatra Core Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO & Search Visibility" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand & Digital Marketing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Automation & Integration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic & Creative Design" } },
        ],
      },
    };

    const structuredData = [organizationSchema, websiteSchema, serviceSchema];

    const existingScript = document.getElementById("structured-data");
    if (existingScript) existingScript.remove();

    const script = document.createElement("script");
    script.id = "structured-data";
    script.type = "application/ld+json";
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.getElementById("structured-data")?.remove();
    };
  }, [type]);

  return null;
};

export default StructuredData;
