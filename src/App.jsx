import React, { useState, useEffect, useCallback } from 'react';
import { ToastProvider } from './components/common/Toast';
import { Navbar } from './components/common/Navbar';
import { Ticker } from './components/common/Ticker';
import { Hero } from './components/home/Hero';
import { RoleSelectorHero } from './components/home/RoleSelectorHero';
import { WelcomeModal } from './components/home/WelcomeModal';
import { OwnerDashboard } from './components/petOwner/OwnerDashboard';
import { CareActivityHub } from './components/interactive/CareActivityHub';
import { TodayWithPet } from './components/interactive/TodayWithPet';
import { QuickWellnessCheck } from './components/interactive/QuickWellnessCheck';
import { PetPersonalityQuiz } from './components/interactive/PetPersonalityQuiz';
import { CareChallengeAndBadges } from './components/interactive/CareChallengeAndBadges';
import { PetCareHub } from './components/petCare/PetCareHub';
import { CareCalendarSection } from './components/interactive/CareCalendarSection';
import { ProductCatalog } from './components/products/ProductCatalog';
import { VetSection } from './components/veterinary/VetSection';
import { ShelterSection } from './components/adoption/ShelterSection';
import { PetMemoryWall } from './components/interactive/PetMemoryWall';
import { CommunitySection } from './components/interactive/CommunitySection';
import { EmergencyHub } from './components/emergency/EmergencyHub';
import { PetFactsWidget } from './components/interactive/PetFactsWidget';
import { AboutSection } from './components/about/AboutSection';
import { FeedbackSection } from './components/feedback/FeedbackSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/common/Footer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { CustomerProfilePanel } from './components/common/CustomerProfilePanel';
import { EmergencyFloatingPill } from './components/common/EmergencyFloatingPill';

import { useData } from './hooks/useData';
import { useXmlConfig } from './hooks/useXmlConfig';

function MainApp() {
  // User Persona Profile in localStorage
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('furever_user_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      name: 'Ahmed',
      category: 'Pet Owner',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      lastLogin: new Date().toISOString()
    };
  });

  const [activePet, setActivePet] = useState({
    id: "pet-01",
    name: "Buddy",
    species: "Dog",
    breed: "Golden Retriever",
    age: "3 Years",
    gender: "Male",
    weight: "31.5 kg",
    wellnessScore: 94,
    avatar: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
  });

  const [isProfilePanelOpen, setIsProfilePanelOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Load All JSON Data Sets with caching
  const { data: petsData } = useData('pets.json');
  const { data: productsData, loading: productsLoading, error: productsError } = useData('products.json');
  const { data: vetsData } = useData('veterinarians.json');
  const { data: medicalRecordsData } = useData('medicalRecords.json');
  const { data: adoptionPetsData } = useData('adoptionPets.json');
  const { data: appointmentsData } = useData('appointments.json');
  const { data: eventsData } = useData('events.json');
  const { data: careTipsData } = useData('careTips.json');
  const { data: emergencyData } = useData('emergencyContacts.json');
  const { data: successStoriesData } = useData('successStories.json');

  // Interactive JSON Data Sets
  const { data: activitiesData } = useData('careActivities.json');
  const { data: hubActivitiesData } = useData('petActivitiesHub.json');
  const { data: wellnessData } = useData('wellnessQuestions.json');
  const { data: personalityData } = useData('personalityQuestions.json');
  const { data: challengesData } = useData('challenges.json');
  const { data: achievementsData } = useData('achievements.json');
  const { data: memoriesData } = useData('memories.json');
  const { data: calendarData } = useData('careCalendar.json');
  const { data: communityPostsData } = useData('communityPosts.json');
  const { data: factsData } = useData('petFacts.json');

  // Load XML Configuration
  const { config: xmlConfig } = useXmlConfig();

  // Keep activePet in sync when petsData loads
  useEffect(() => {
    if (petsData && petsData.length > 0 && activePet.id === 'pet-01') {
      setActivePet(petsData[0]);
    }
  }, [petsData]);

  // Save profile to localStorage
  const handleSaveProfile = useCallback((newProfile) => {
    setUserProfile(newProfile);
    try {
      localStorage.setItem('furever_user_profile', JSON.stringify(newProfile));
    } catch (e) {}
  }, []);

  // Smooth Navigation with Navbar height offset compensation
  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero' || sectionId === 'home') {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        left: 0,
        behavior: 'smooth'
      });
    }
  }, []);

  // Passive Scrollspy to detect active section
  useEffect(() => {
    const sections = [
      'hero', 'pet-owner', 'care-activities', 'today-pet', 'wellness-check', 
      'personality-quiz', 'pet-care', 'care-calendar', 'products', 
      'veterinary', 'adoption', 'memory-wall', 'community', 
      'about', 'emergency', 'contact', 'feedback'
    ];
    
    let isTicking = false;
    const handleScroll = () => {
      if (!isTicking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY + 160;
          for (const section of sections) {
            const el = document.getElementById(section);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(section);
                break;
              }
            }
          }
          isTicking = false;
        });
        isTicking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectSearchResult = useCallback((result) => {
    if (result.targetSection) {
      handleNavigate(result.targetSection);
    }
  }, [handleNavigate]);

  return (
    <div className="flex flex-col min-h-screen bg-theme-bg text-theme-text">
      {/* 1. PERMANENTLY FIXED NAVBAR WITH PROMINENT CUSTOMER PROFILE ACCESS */}
      <Navbar
        userProfile={userProfile}
        activePet={activePet}
        onOpenProfilePanel={() => setIsProfilePanelOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* 2. MAIN CONTENT WRAPPER WITH TOP PADDING */}
      <main className="flex-1 pt-[66px] sm:pt-[72px] lg:pt-[76px]">
        {/* Real-time Telemetry Ticker */}
        <Ticker />

        {/* 1. HERO */}
        <Hero
          onNavigate={handleNavigate}
          userProfile={userProfile}
        />

        {/* 2. CHOOSE YOUR EXPERIENCE / PATHWAY SELECTOR */}
        <RoleSelectorHero
          onNavigate={handleNavigate}
          onSelectRole={(role) => handleSaveProfile({ ...userProfile, category: role })}
        />

        {/* 3. PET OWNER EXPERIENCE COMMAND CENTER */}
        <OwnerDashboard
          initialPets={petsData || []}
          careTips={careTipsData || {}}
          userProfile={userProfile}
          activePetId={activePet?.id}
          onSelectPet={setActivePet}
          onNavigate={handleNavigate}
          onOpenUserModal={() => setIsUserModalOpen(true)}
        />

        {/* 4. CARE ACTIVITY HUB (Move & Play, Brain Time, Grooming, Training, Hydration, Bonding) */}
        <CareActivityHub
          hubData={hubActivitiesData || {}}
        />

        {/* 5. TODAY WITH YOUR PET & DAILY CARE ROUTINE */}
        <TodayWithPet
          activitiesData={activitiesData || {}}
        />

        {/* 6. QUICK WELLNESS CHECK (Non-Diagnostic Assessment) */}
        <QuickWellnessCheck
          wellnessData={wellnessData || {}}
          onNavigate={handleNavigate}
        />

        {/* 7. DISCOVER YOUR PET'S PERSONALITY QUIZ */}
        <PetPersonalityQuiz
          personalityData={personalityData || {}}
        />

        {/* 8. 7-DAY PET CARE CHALLENGE & ACHIEVEMENTS */}
        <CareChallengeAndBadges
          challenges={challengesData || []}
          achievements={achievementsData || []}
        />

        {/* 9. MASTER PET CARE HUB */}
        <PetCareHub
          careTips={careTipsData || {}}
        />

        {/* 10. COMPANION CARE CALENDAR */}
        <CareCalendarSection
          calendarData={calendarData || []}
        />

        {/* 11. PRODUCT SHOWCASE */}
        <ProductCatalog
          products={productsData || []}
          loading={productsLoading}
          error={productsError}
        />

        {/* 12. VETERINARIAN SUITE & EHR */}
        <VetSection
          veterinarians={vetsData || []}
          medicalRecords={medicalRecordsData || []}
          appointments={appointmentsData || []}
        />

        {/* 13. SHELTER & ADOPTION ALLIANCE */}
        <ShelterSection
          adoptionPets={adoptionPetsData || []}
          successStories={successStoriesData || []}
          events={eventsData || []}
        />

        {/* 14. FOREVER MOMENTS MEMORY WALL */}
        <PetMemoryWall
          memories={memoriesData || []}
        />

        {/* 15. PET CARE COMMUNITY FEED */}
        <CommunitySection
          communityPosts={communityPostsData || []}
        />

        {/* 16. DID YOU KNOW? PET FACTS TRIVIA */}
        <PetFactsWidget
          facts={factsData || []}
        />

        {/* 17. ABOUT US & ACCREDITATIONS (XML Grounded) */}
        <AboutSection
          xmlConfig={xmlConfig}
        />

        {/* 18. 24/7 EMERGENCY & TOXICOLOGY HUB */}
        <EmergencyHub
          emergencyData={emergencyData || {}}
        />

        {/* 19. FEEDBACK & REVIEW */}
        <FeedbackSection />

        {/* 20. CONTACT & CONCIERGE */}
        <ContactSection
          xmlConfig={xmlConfig}
        />
      </main>

      {/* FOOTER */}
      <Footer onNavigate={handleNavigate} />

      {/* Persistent Floating Emergency Quick Access Pill */}
      <EmergencyFloatingPill
        emergencyData={emergencyData || {}}
        onNavigate={handleNavigate}
      />

      {/* Global Modals & Separate Customer Profile Panel */}
      <CustomerProfilePanel
        isOpen={isProfilePanelOpen}
        onClose={() => setIsProfilePanelOpen(false)}
        userProfile={userProfile}
        activePet={activePet}
        onNavigate={handleNavigate}
        onOpenEditProfile={() => setIsUserModalOpen(true)}
      />

      <WelcomeModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        userProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <MainApp />
    </ToastProvider>
  );
}
