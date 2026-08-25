import { useState, useEffect } from 'react';

const defaultConfig = {
  appInfo: {
    name: "FurEver Care",
    tagline: "They Deserve Forever Love.",
    version: "2.4.0-Production",
    organization: "FurEver Global Veterinary & Companion Alliance",
    foundedYear: "2021",
    mission: "To elevate pet well-being through integrated veterinary medicine, compassionate rescue logistics, and empowering pet parents with verified clinical wisdom.",
    vision: "A world where every companion animal receives lifelong compassionate care, individualized preventive medicine, and a loving forever home.",
    emergencyLine: "+1 (800) 555-9911",
    headquarters: "450 Medical Arts Boulevard, Central Metro, CA 94103",
    supportEmail: "concierge@furevercare.org"
  },
  navigation: [
    { id: "hero", label: "Home", icon: "Home", isPrimary: true },
    { id: "about", label: "About", icon: "Info", isPrimary: true },
    { id: "pet-care", label: "Pet Care", icon: "HeartPulse", isPrimary: true },
    { id: "products", label: "Products", icon: "ShoppingBag", isPrimary: true },
    { id: "veterinary", label: "Veterinary", icon: "Stethoscope", isPrimary: true },
    { id: "adoption", label: "Adoption", icon: "Sparkles", isPrimary: true },
    { id: "emergency", label: "Emergency", icon: "AlertTriangle", isPrimary: true, badge: "24/7" },
    { id: "contact", label: "Contact", icon: "PhoneCall", isPrimary: true }
  ],
  userCategories: [
    { key: "owner", title: "Pet Owner", description: "Personalized companion wellness profiles, feeding & grooming trackers, and reminder hubs.", icon: "User" },
    { key: "veterinarian", title: "Veterinarian", description: "Clinical appointments management, multi-patient medical history, and diagnostics console.", icon: "Stethoscope" },
    { key: "shelter", title: "Animal Shelter", description: "Rescue intake listings, adoption candidate matchmaking, and community event coordination.", icon: "Building2" }
  ],
  accreditations: [
    { id: "cert-01", name: "AAHA Accredited Excellence", issuer: "American Animal Hospital Association", level: "Tier-1 Clinical Gold Standard", year: "2026" },
    { id: "cert-02", name: "Fear-Free Certified Practice", issuer: "Fear Free Pets Global", level: "Practice-Wide Certification", year: "2026" },
    { id: "cert-03", name: "Cat Friendly Practice Gold", issuer: "American Association of Feline Practitioners", level: "Gold Standard Hospital", year: "2026" },
    { id: "cert-04", name: "VECCS Certified Trauma Center", issuer: "Veterinary Emergency & Critical Care Society", level: "Level I 24/7 Emergency Facility", year: "2026" }
  ],
  features: {
    wellnessScore: { enabled: true, refreshRateSec: 3600, algorithm: "clinical-composite-v3" },
    geoTicker: { enabled: true, fallbackLocation: "Metropolitan Care Hub" },
    simulationCounter: { enabled: true, initialCount: 142850, tickStep: 1 },
    bAndWThemes: { enabled: true, defaultTheme: "light" }
  }
};

export function useXmlConfig() {
  const [config, setConfig] = useState(defaultConfig);
  const [loading, setLoading] = useState(true);
  const [xmlSource, setXmlSource] = useState('fallback');

  useEffect(() => {
    let isMounted = true;

    fetch('/config/config.xml')
      .then(res => {
        if (!res.ok) throw new Error('XML file response not OK');
        return res.text();
      })
      .then(xmlText => {
        if (!isMounted) return;
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        // Parse error check
        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
          throw new Error('XML Parsing Syntax Error');
        }

        // Parse App Info
        const appInfoEl = xmlDoc.querySelector('appInfo');
        const parsedAppInfo = appInfoEl ? {
          name: appInfoEl.querySelector('name')?.textContent || defaultConfig.appInfo.name,
          tagline: appInfoEl.querySelector('tagline')?.textContent || defaultConfig.appInfo.tagline,
          version: appInfoEl.querySelector('version')?.textContent || defaultConfig.appInfo.version,
          organization: appInfoEl.querySelector('organization')?.textContent || defaultConfig.appInfo.organization,
          foundedYear: appInfoEl.querySelector('foundedYear')?.textContent || defaultConfig.appInfo.foundedYear,
          mission: appInfoEl.querySelector('mission')?.textContent || defaultConfig.appInfo.mission,
          vision: appInfoEl.querySelector('vision')?.textContent || defaultConfig.appInfo.vision,
          emergencyLine: appInfoEl.querySelector('emergencyLine')?.textContent || defaultConfig.appInfo.emergencyLine,
          headquarters: appInfoEl.querySelector('headquarters')?.textContent || defaultConfig.appInfo.headquarters,
          supportEmail: appInfoEl.querySelector('supportEmail')?.textContent || defaultConfig.appInfo.supportEmail
        } : defaultConfig.appInfo;

        // Parse Navigation
        const navElements = xmlDoc.querySelectorAll('navigation > navItem');
        const parsedNav = navElements.length > 0 ? Array.from(navElements).map(el => ({
          id: el.getAttribute('id') || '',
          label: el.getAttribute('label') || '',
          icon: el.getAttribute('icon') || 'Circle',
          isPrimary: el.getAttribute('isPrimary') === 'true',
          badge: el.getAttribute('badge') || undefined
        })) : defaultConfig.navigation;

        // Parse User Categories
        const catElements = xmlDoc.querySelectorAll('userCategories > category');
        const parsedCategories = catElements.length > 0 ? Array.from(catElements).map(el => ({
          key: el.getAttribute('key') || '',
          title: el.querySelector('title')?.textContent || '',
          description: el.querySelector('description')?.textContent || '',
          icon: el.querySelector('icon')?.textContent || 'User'
        })) : defaultConfig.userCategories;

        // Parse Accreditations
        const certElements = xmlDoc.querySelectorAll('accreditations > certification');
        const parsedCerts = certElements.length > 0 ? Array.from(certElements).map(el => ({
          id: el.getAttribute('id') || '',
          name: el.querySelector('name')?.textContent || '',
          issuer: el.querySelector('issuer')?.textContent || '',
          level: el.querySelector('level')?.textContent || '',
          year: el.querySelector('year')?.textContent || ''
        })) : defaultConfig.accreditations;

        setConfig({
          appInfo: parsedAppInfo,
          navigation: parsedNav,
          userCategories: parsedCategories,
          accreditations: parsedCerts,
          features: defaultConfig.features
        });
        setXmlSource('parsed-xml');
        setLoading(false);
      })
      .catch(err => {
        console.warn('[useXmlConfig Fallback]', err);
        if (isMounted) {
          setConfig(defaultConfig);
          setXmlSource('fallback');
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { config, loading, xmlSource };
}
