# FurEver Care — "They Deserve Forever Love."

A complete, production-quality, responsive Single Page Application (SPA) providing an all-in-one digital pet-care ecosystem for **Pet Owners**, **Veterinarians**, and **Animal Shelters**.

Built from scratch with an original luxury **Black & White** visual identity, client-side **JSON/XML data architecture**, and interactive micro-interactions.

---

## 🌟 Key Features & Ecosystem Modules

### 1. Brand Identity & Luxury Editorial Aesthetic
* **Monochrome Palette**: Smooth animated theme switching between **Light Mode** (pure white `#FFFFFF`, paper off-white `#F8F9FA`, deep black `#0A0A0A`) and **Dark Mode** (onyx `#090A0C`, graphite `#16181E`, titanium `#FAFAFA`).
* **Theme Persistence**: Preserved in `localStorage` across browsing sessions.
* **Logo Mark**: Signature vector insignia harmonizing a paw print, a heart, and a continuous infinity symbol.

### 2. Live Telemetry & Real-Time Info Ticker
* **Live System Clock**: Dynamic date and digital time updated to the second.
* **HTML5 Geolocation Integration**: Real-time user city/region detection with graceful *"Location unavailable"* error boundary.
* **Simulated Live Visitor Telemetry**: Natural session-preserved visitor activity counter.
* **Emergency Broadcast Alerts**: Real-time ticker items for veterinary triage status and community drives.

### 3. Personalized User Persona & Onboarding
* **Header & Modal Persona Selector**: Switch seamlessly between **Pet Owner**, **Veterinarian**, and **Animal Shelter**.
* **Dynamic Welcome Greeting**: *"Welcome back, [First Name]. Let's make today better for your companion."*
* **Session Persistence**: Persona role and name badge displayed continuously in the navbar.

### 4. Pet Owner Experience & Health Command Center
* **Interactive Pet Profile Manager**: Profile cards with species, breed, age, gender, weight, microchip ID, and vaccine timeline.
* **Animated Circular Wellness Score**: SVG circular progress meter (e.g. `94 / 100`) with dynamic sub-metrics (Nutrition, Preventive Care, Activity, Dental).
* **Clinical Care Reminders Checklist**: Active countdowns for upcoming DHPP boosters, grooming appointments, and supplement schedules.
* **Daily Veterinary Tip Generator**: Rotating clinical tips curated from veterinary board specialists.
* **Add Companion Profile Simulator**: Instant client-side creation of new pet profiles.

### 5. Comprehensive Pet Care Hub
* **Feeding Guide**: Age-specific dietary protocols (Puppies, Adult Dogs, Kittens, Adult Cats) with exact gram portions and warning alerts.
* **Grooming & Hygiene Protocols**: Step-by-step guides for Brushing, Therapeutic Bathing, Precision Claw Grinding, and Coat Conditioning with media/video demonstration modal popups.
* **Health & Preventive Care**: Clinical action plans for oral hygiene, weight management, and communicable disease shields.
* **Humane Training Academy**: Interactive practice checklists for core commands, positive marker mechanics, house/crate training, and reactivity desensitization.

### 6. Curated Veterinary Marketplace
* **Product Catalog**: Dog & Cat Food, Toys, Grooming Essentials, Bedding & Apparel, and Health Supplements.
* **Dynamic Multi-Criteria Search & Filter**: Real-time keyword search, category pill filters, and sorting (Price Low/High, Rating, Alphabetical).
* **Quick-View Modal**: Image gallery, detailed ingredient/material specifications, and review telemetry.
* **Demonstration Bag & Buy Now Flow**: Instant toast notifications and simulated shopping cart counter.

### 7. Veterinarian Suite & Electronic Health Records
* **Clinical Directory**: Practitioner profiles, board certifications (ACVS, CCRP, AEMV, VECCS), and contact details.
* **Interactive Appointment Schedule**: Visual slot cards categorized by *Available*, *Booked*, or *Unavailable* status with instant booking modal simulation.
* **Electronic Health Records (EHR) Explorer**: Detailed diagnostic histories, vital signs ribbon (Weight, Temperature, Heart Rate, Respiration), clinical notes, and prescription logs.
* **Log New Clinical Record Simulator**: Tool for veterinarians to simulate new diagnostic entries.

### 8. Animal Shelter & Adoption Alliance
* **Multi-Facet Rescue Filter**: Search adoptable pets by species (Dog, Cat, Rabbit, Other), age, breed, and shelter location.
* **Detailed Rescue Dossier Modal**: Full biography, behavioral attributes, and multi-step "Apply to Adopt" questionnaire.
* **Adoption Success Stories**: Heartwarming transformation stories with before/after adoption notes and family quotes.
* **Community Drives Calendar**: Adoption galas, free rabies/microchip wellness camps, and seminars with instant RSVP reservation.

### 9. 24/7 Critical Emergency & Poison Response
* **24-Hour Hotlines**: Direct speed-dial triggers for ASPCA Animal Poison Control, Pet Poison Helpline, and Trauma Dispatch.
* **First Aid & Triage Protocols**: Step-by-step CPR rhythm instructions, choking Heimlich maneuvers, severe hemorrhage control, and heatstroke cooling guidelines.
* **Searchable Toxicology Directory**: Real-time search for common toxins (Chocolate, Xylitol, Lilies, Grapes, Antifreeze, Ibuprofen) with danger levels and immediate action steps.
* **Level-I Emergency Hospital Directory**: 24/7 facilities with distance telemetry and emergency capabilities.

### 10. Meaningful XML Integration
* `public/config/config.xml`: Structured configuration for application metadata, clinic accreditations, system versioning, and feature toggles.
* Custom `useXmlConfig` hook leveraging `DOMParser` with full structured fallback.

### 11. Global Search Modal (⌘K / Ctrl+K)
* Instant multi-dataset search across products, adoptable pets, care guides, and veterinarians.

### 12. Feedback & Review System
* Interactive star rating (1–5 stars), categorized feedback form, and confetti celebration animation on submission.

---

## 🛠️ Technology Stack

* **Frontend Framework**: React 18 (Vite SPA)
* **Styling**: Tailwind CSS v4 + Custom Black & White CSS Tokens + Glassmorphism
* **Icons**: Lucide React
* **Micro-Interactions**: Custom 3D perspective mouse tilt (`TiltCard.jsx`), keyframe float animations, canvas confetti
* **Data Sources**: Pure client-side static JSON files (`/data/*.json`) and structured XML (`/config/config.xml`)
* **State & Persistence**: React State + `localStorage` / `sessionStorage` (No external backend database required)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 📂 Project Structure

```
FurEver-Care/
├── public/
│   ├── config/
│   │   └── config.xml             # XML Application Configuration & Accreditations
│   ├── data/
│   │   ├── pets.json              # Companion profiles & health vitals
│   │   ├── products.json          # Curated marketplace products
│   │   ├── veterinarians.json     # Clinical practitioner profiles
│   │   ├── medicalRecords.json    # Electronic health records & prescriptions
│   │   ├── adoptionPets.json      # Shelter adoptable animals
│   │   ├── appointments.json      # Consultation time-slots
│   │   ├── events.json            # Community drives & wellness camps
│   │   ├── careTips.json          # Nutrition, grooming, health & training guides
│   │   ├── emergencyContacts.json # 24/7 Hotlines, trauma clinics & toxins
│   │   └── successStories.json    # Adoption transformation stories
│   └── favicon.svg                # Custom paw + heart + infinity SVG icon
│
├── src/
│   ├── components/
│   │   ├── about/
│   │   │   └── AboutSection.jsx
│   │   ├── adoption/
│   │   │   └── ShelterSection.jsx
│   │   ├── common/
│   │   │   ├── Footer.jsx
│   │   │   ├── GlobalSearchModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ThemeSwitcher.jsx
│   │   │   ├── Ticker.jsx
│   │   │   ├── TiltCard.jsx
│   │   │   └── Toast.jsx
│   │   ├── contact/
│   │   │   └── ContactSection.jsx
│   │   ├── emergency/
│   │   │   └── EmergencyHub.jsx
│   │   ├── feedback/
│   │   │   └── FeedbackSection.jsx
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   └── WelcomeModal.jsx
│   │   ├── petCare/
│   │   │   └── PetCareHub.jsx
│   │   ├── petOwner/
│   │   │   └── OwnerDashboard.jsx
│   │   ├── products/
│   │   │   └── ProductCatalog.jsx
│   │   └── veterinary/
│   │       └── VetSection.jsx
│   ├── hooks/
│   │   ├── useData.js
│   │   ├── useGeolocation.js
│   │   ├── useTheme.js
│   │   └── useXmlConfig.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔒 Compliance with Requirements
* **Zero Database**: Pure client-side data architecture using JSON and XML.
* **No Server-Side Writing**: User inputs exist strictly in React state and `localStorage`.
* **Clean Code**: Fully modular, typed props, zero placeholder `TODO` comments.
* **Accessibility**: Full semantic HTML5, high contrast ratios in both Light and Dark themes, ARIA labels, keyboard navigation, and `prefers-reduced-motion` support.
