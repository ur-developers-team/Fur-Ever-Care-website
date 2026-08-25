import React, { useState, useEffect, useMemo } from 'react';
import { 
  Heart, Plus, Calendar, ShieldCheck, Activity, Award, Bell, 
  Sparkles, ChevronRight, CheckCircle2, Circle, AlertCircle, 
  Flame, RefreshCw, Stethoscope, ShoppingBag, ArrowRight, 
  Clock, Scissors, Brain, Droplets, Utensils, Zap, Moon 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function OwnerDashboard({ 
  initialPets = [], 
  careTips = {}, 
  userProfile = { name: 'Ahmed', category: 'Pet Owner' },
  activePetId,
  onSelectPet,
  onNavigate,
  onOpenUserModal
}) {
  const { showToast } = useToast();
  
  const [pets, setPets] = useState(() => {
    const saved = localStorage.getItem('furever_user_pets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return initialPets.length > 0 ? initialPets : [
      {
        id: "pet-01",
        name: "Buddy",
        species: "Dog",
        breed: "Golden Retriever",
        age: "3 Years",
        gender: "Male",
        weight: "31.5 kg",
        microchip: "985-141-002-891",
        vaccination: "Up to Date (DHPP, Rabies, Bordetella)",
        lastCheckup: "14 Aug 2026",
        nextVaccineDate: "12 Sep 2026",
        wellnessScore: 94,
        avatar: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
        metrics: { nutrition: 96, preventiveCare: 92, activity: 90, dental: 98 },
        allergies: ["Grain (mild)"],
        personality: ["Affectionate", "Energetic", "Gentle with kids"],
        diet: "2.5 cups Royal Canin Golden Adult / day"
      },
      {
        id: "pet-02",
        name: "Luna",
        species: "Cat",
        breed: "British Shorthair",
        age: "2 Years",
        gender: "Female",
        weight: "4.2 kg",
        microchip: "985-141-003-442",
        vaccination: "Up to Date (FVRCP, FeLV, Rabies)",
        lastCheckup: "02 Jul 2026",
        nextVaccineDate: "15 Oct 2026",
        wellnessScore: 91,
        avatar: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
        metrics: { nutrition: 94, preventiveCare: 90, activity: 88, dental: 92 },
        allergies: ["None reported"],
        personality: ["Calm", "Curious", "Loves sunbathing"],
        diet: "75g Hill's Science Diet Indoor Adult / day"
      }
    ];
  });

  // Sync pets if loaded later
  useEffect(() => {
    if (initialPets.length > 0 && !localStorage.getItem('furever_user_pets')) {
      setPets(initialPets);
    }
  }, [initialPets]);

  const [selectedPetId, setSelectedPetId] = useState(activePetId || pets[0]?.id || 'pet-01');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [dailyTipIndex, setDailyTipIndex] = useState(0);

  // Today's Care Plan Checklist State (preserved in session/local state)
  const [carePlanDone, setCarePlanDone] = useState({
    'plan-1': true,
    'plan-2': true,
    'plan-3': false,
    'plan-4': false,
    'plan-5': false,
    'plan-6': false
  });

  // What Should We Do Now suggester state
  const [suggesterIndex, setSuggesterIndex] = useState(0);

  const carePlanItems = [
    { id: 'plan-1', title: 'Morning Meal & Supplement', time: '08:00 AM', category: 'Nutrition', icon: Utensils },
    { id: 'plan-2', title: '20-Minute Move & Play Session', time: '10:00 AM', category: 'Exercise', icon: Activity },
    { id: 'plan-3', title: 'Midday Water Fountain Check', time: '01:00 PM', category: 'Hydration', icon: Droplets },
    { id: 'plan-4', title: '5-Minute Positive Marker Training', time: '04:30 PM', category: 'Training', icon: Zap },
    { id: 'plan-5', title: 'Coat De-Shedding & Paw Balming', time: '06:00 PM', category: 'Grooming', icon: Scissors },
    { id: 'plan-6', title: 'Evening Meal & Dental Foam', time: '08:00 PM', category: 'Nutrition', icon: Heart }
  ];

  const suggestedActivities = [
    { title: '10-Minute Move & Play session', desc: 'Brisk cardio exercise and agility ball play in the hallway.', target: 'care-activities' },
    { title: 'Find the Treat Puzzle game', desc: 'Hide small healthy treats under paper cups to engage their nose.', target: 'care-activities' },
    { title: 'Gentle Ear Base & Shoulder Massage', desc: 'Stimulate the vagus nerve and promote deep calming oxytocin.', target: 'care-activities' },
    { title: 'Head-to-Tail Wellness Review', desc: 'Check eyes, ears, and paw pads to maintain clinical vigilance.', target: 'wellness-check' }
  ];

  const currentPet = pets.find(p => p.id === selectedPetId) || pets[0] || {};

  const handleCompanionSwitch = (id) => {
    setSelectedPetId(id);
    if (onSelectPet) {
      const found = pets.find(p => p.id === id);
      if (found) onSelectPet(found);
    }
  };

  const toggleCarePlanItem = (id, title) => {
    setCarePlanDone(prev => {
      const next = !prev[id];
      if (next) {
        showToast(`Completed: "${title}"!`, 'success');
      }
      return { ...prev, [id]: next };
    });
  };

  const completedPlanCount = Object.values(carePlanDone).filter(Boolean).length;
  const carePlanPercent = Math.round((completedPlanCount / carePlanItems.length) * 100);

  // Form State for Adding Pet
  const [newPet, setNewPet] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    weight: '',
    vaccination: 'Up to Date',
    avatar: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    allergies: 'None'
  });

  const handleAddPet = (e) => {
    e.preventDefault();
    if (!newPet.name.trim()) return;

    const created = {
      id: `pet-${Date.now()}`,
      name: newPet.name.trim(),
      species: newPet.species,
      breed: newPet.breed || 'Companion Breed',
      age: newPet.age || '1 Year',
      gender: newPet.gender,
      weight: newPet.weight ? `${newPet.weight} kg` : '10.0 kg',
      microchip: '985-Pending-Registration',
      vaccination: newPet.vaccination,
      lastCheckup: 'Today (New Entry)',
      nextVaccineDate: 'Scheduled in 6 months',
      wellnessScore: 92,
      avatar: newPet.avatar || 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
      metrics: { nutrition: 90, preventiveCare: 90, activity: 90, dental: 90 },
      allergies: [newPet.allergies || 'None reported'],
      personality: ['Loving', 'Curious'],
      diet: 'Balanced Premium Formula'
    };

    const updatedList = [...pets, created];
    setPets(updatedList);
    setSelectedPetId(created.id);
    if (onSelectPet) onSelectPet(created);
    localStorage.setItem('furever_user_pets', JSON.stringify(updatedList));
    setIsAddModalOpen(false);
    showToast(`Pet profile for ${created.name} created successfully!`, 'success');
  };

  const currentSuggestion = suggestedActivities[suggesterIndex % suggestedActivities.length];

  return (
    <section id="pet-owner" className="py-14 bg-[#FFF5F8]/40 border-t border-[#E9DDE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* 1. CUSTOMER WELCOME BANNER & COMPANION SWITCHER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9DDE2] shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
            {/* Customer Avatar with Quick Edit Trigger */}
            <div 
              className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-2xl overflow-hidden border-2 border-[#E85D8C] shadow-md group cursor-pointer shrink-0 bg-white"
              onClick={() => onOpenUserModal && onOpenUserModal()}
              title="Click to Change Profile Photo"
            >
              <img
                src={userProfile?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                alt={userProfile?.name || 'Customer'}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[9px] font-mono font-bold">
                <span>CHANGE</span>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5F8] text-xs font-bold uppercase tracking-wider text-[#E85D8C] mb-2 font-mono border border-[#E9DDE2]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Personal Guardian Command Center</span>
              </div>
              <h2 className="text-heading-section text-[#171717] flex items-center gap-3">
                <span>Welcome back, {userProfile?.name || 'Ahmed'}</span>
                <button
                  onClick={() => onOpenUserModal && onOpenUserModal()}
                  className="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold text-[#E85D8C] bg-[#FFF5F8] hover:bg-[#FDE3EC] border border-[#E9DDE2] transition-colors"
                >
                  Edit Profile
                </button>
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] mt-1">
                Let's make today a healthier, happier, and more loved day for <strong className="text-[#171717]">{currentPet.name}</strong>.
              </p>
            </div>
          </div>

          {/* Companion Switcher (My Pets) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 shrink-0">
            <span className="text-xs font-bold uppercase text-[#777777] font-mono mr-1 hidden sm:inline">My Pets:</span>
            {pets.map((p) => (
              <button
                key={p.id}
                onClick={() => handleCompanionSwitch(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
                  selectedPetId === p.id
                    ? 'bg-[#E85D8C] text-white shadow-md scale-105'
                    : 'bg-[#FFF5F8] text-[#171717] hover:bg-[#FDE3EC] border border-[#E9DDE2]'
                }`}
              >
                <img
                  src={p.avatar}
                  alt={p.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span>{p.name}</span>
              </button>
            ))}

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-3.5 py-2 rounded-full border border-dashed border-[#E85D8C] text-xs font-bold text-[#E85D8C] hover:bg-[#FFF5F8] flex items-center gap-1 shrink-0"
              title="Add New Companion"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* 2. QUICK ACTION BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {[
            { label: 'My Pet', icon: Heart, target: 'pet-owner' },
            { label: 'Care Activities', icon: Activity, target: 'care-activities' },
            { label: 'Veterinarian', icon: Stethoscope, target: 'veterinary' },
            { label: 'Products', icon: ShoppingBag, target: 'products' },
            { label: 'Adoption', icon: Sparkles, target: 'adoption' },
            { label: 'Emergency 24/7', icon: AlertCircle, target: 'emergency', isRed: true }
          ].map((act, i) => {
            const Icon = act.icon;
            return (
              <button
                key={i}
                onClick={() => onNavigate && onNavigate(act.target)}
                className={`p-3.5 rounded-2xl border transition-all duration-150 flex flex-col items-center justify-center gap-2 text-center group ${
                  act.isRed
                    ? 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/40'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 hover:scale-102 shadow-sm'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${act.isRed ? 'text-rose-600 animate-pulse' : 'text-zinc-900 dark:text-white'}`} />
                <span className="text-xs font-bold">{act.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3. MAIN DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: EDITORIAL PET PROFILE CARD (5 COLS) */}
          <div className="lg:col-span-5 space-y-6">
            <TiltCard maxTilt={5} scale={1.01}>
              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl relative overflow-hidden">
                {/* Pet Header Photo & Details */}
                <div className="flex items-start gap-5">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-zinc-900 dark:border-white shrink-0 shadow-md bg-zinc-950">
                    <img
                      src={currentPet.avatar}
                      alt={currentPet.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200 dark:border-zinc-700">
                        {currentPet.species || 'Canine'}
                      </span>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white mt-1 truncate">
                      {currentPet.name}
                    </h3>
                    <p className="text-xs text-zinc-500 font-medium truncate">
                      {currentPet.breed} • {currentPet.age} • {currentPet.gender}
                    </p>
                    <p className="text-[11px] text-zinc-400 font-mono mt-1">
                      Chip ID: {currentPet.microchip || '985-Registered'}
                    </p>
                  </div>
                </div>

                {/* Key Vitals Grid */}
                <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-800">
                    <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono">Weight</div>
                    <div className="text-lg font-black text-zinc-900 dark:text-white mt-0.5">{currentPet.weight || '31.5 kg'}</div>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Ideal BCS 4.5/9</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-800">
                    <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono">Vaccine Status</div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-white mt-1 truncate">
                      {currentPet.vaccination ? 'Up to Date' : 'Due Soon'}
                    </div>
                    <div className="text-[10px] text-zinc-500 truncate">Next: {currentPet.nextVaccineDate || '12 Sep 2026'}</div>
                  </div>
                </div>

                {/* Dietary & Allergies */}
                <div className="mt-4 space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40">
                    <strong className="text-zinc-900 dark:text-zinc-200 font-mono uppercase text-[10px] block mb-0.5">Dietary Regimen:</strong>
                    <span className="text-zinc-600 dark:text-zinc-400">{currentPet.diet || 'Standard Veterinary Formula'}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40">
                    <strong className="text-zinc-900 dark:text-zinc-200 font-mono uppercase text-[10px] block mb-0.5">Allergies:</strong>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      {Array.isArray(currentPet.allergies) ? currentPet.allergies.join(', ') : currentPet.allergies || 'None reported'}
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* WHAT SHOULD WE DO NOW? (Smart Activity Suggester) */}
            <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                  What Should We Do Now?
                </span>
                <button
                  onClick={() => setSuggesterIndex(prev => prev + 1)}
                  className="text-xs font-mono text-zinc-500 hover:text-zinc-950 dark:hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Show Another</span>
                </button>
              </div>

              <h4 className="text-base font-bold text-zinc-950 dark:text-white">
                {currentPet.name} might enjoy a {currentSuggestion.title}.
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {currentSuggestion.desc}
              </p>

              <button
                onClick={() => onNavigate && onNavigate(currentSuggestion.target)}
                className="mt-4 w-full py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:scale-102 transition-transform"
              >
                <span>Start Activity</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: TODAY'S CARE PLAN & WELLNESS SCORE & STREAK (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* TODAY'S CARE PLAN WITH INTERACTIVE CHECKLIST */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      Daily Routine
                    </span>
                    {/* Pet Care Streak */}
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50 flex items-center gap-1">
                      <Flame className="w-3 h-3 text-amber-500" />
                      Care Streak: 4 Days
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                    Today's Care Plan
                  </h3>
                </div>

                {/* Progress Counter & Mini Bar */}
                <div className="text-right">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white font-mono">
                    {completedPlanCount} / {carePlanItems.length} Completed
                  </span>
                  <div className="w-32 bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden mt-1">
                    <div 
                      className="bg-zinc-950 dark:bg-white h-full rounded-full transition-all duration-300"
                      style={{ width: `${carePlanPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Checklist Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {carePlanItems.map((item) => {
                  const isDone = carePlanDone[item.id];
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleCarePlanItem(item.id, item.title)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none flex items-center justify-between gap-3 ${
                        isDone
                          ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20 shadow-sm'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-400'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2 rounded-xl shrink-0 ${isDone ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h5 className={`text-xs font-bold truncate ${isDone ? 'text-emerald-900 dark:text-emerald-300 line-through opacity-80' : 'text-zinc-900 dark:text-white'}`}>
                            {item.title}
                          </h5>
                          <span className="text-[10px] font-mono text-zinc-400">{item.time}</span>
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* WELLNESS RATING & ENGAGEMENT SCORE */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="space-y-1.5 text-center sm:text-left">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    Clinical Wellness Index
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                    {currentPet.name}'s Health Index
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm">
                    Calculated from daily dietary balance, vaccine immunization schedule, and recent veterinary clinical records.
                  </p>
                </div>

                {/* Circular Animated SVG Progress Meter */}
                <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-zinc-200 dark:text-zinc-800"
                      fill="transparent"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeDasharray={2 * Math.PI * 50}
                      strokeDashoffset={2 * Math.PI * 50 * (1 - (currentPet.wellnessScore || 92) / 100)}
                      strokeLinecap="round"
                      className="text-zinc-950 dark:text-white transition-all duration-700 ease-out"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-zinc-950 dark:text-white tracking-tighter font-mono">
                      {currentPet.wellnessScore || 92}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-zinc-400 font-mono">
                      / 100
                    </span>
                  </div>
                </div>
              </div>

              {/* Breakdown Bars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-zinc-500">Nutrition</span>
                    <span>{currentPet.metrics?.nutrition || 96}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-zinc-950 dark:bg-white h-full rounded-full" style={{ width: `${currentPet.metrics?.nutrition || 96}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-zinc-500">Preventive</span>
                    <span>{currentPet.metrics?.preventiveCare || 92}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-zinc-950 dark:bg-white h-full rounded-full" style={{ width: `${currentPet.metrics?.preventiveCare || 92}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-zinc-500">Activity</span>
                    <span>{currentPet.metrics?.activity || 90}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-zinc-950 dark:bg-white h-full rounded-full" style={{ width: `${currentPet.metrics?.activity || 90}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-bold mb-1">
                    <span className="text-zinc-500">Dental</span>
                    <span>{currentPet.metrics?.dental || 98}%</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-zinc-950 dark:bg-white h-full rounded-full" style={{ width: `${currentPet.metrics?.dental || 98}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* UP NEXT SCHEDULE */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase text-zinc-400">Up Next Schedule</span>
                <span className="text-xs font-mono text-zinc-500">Synchronized</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 animate-pulse" />
                  <div>
                    <strong className="text-zinc-950 dark:text-white block">{currentPet.name}'s DHPP Vaccine Booster</strong>
                    <span className="text-[11px] text-zinc-500">Sep 12, 2026 • FurEver Central Hospital</span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate && onNavigate('veterinary')}
                  className="px-3 py-1 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-[11px] font-bold shrink-0"
                >
                  View
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 4. RECOMMENDED FOR YOU (Rule-Based Pet Care Guidance) */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-zinc-400">Personalized Insights</span>
              <h4 className="text-xl font-extrabold text-zinc-950 dark:text-white mt-0.5">Recommended For You</h4>
            </div>
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">Tailored to {currentPet.name}'s Profile</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Recommended Activity */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-48">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-rose-500">Recommended Activity</span>
                <h5 className="text-sm font-bold text-zinc-950 dark:text-white mt-1">10-Min Move &amp; Play Walk</h5>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Enhances joint flexibility and stimulates canine olfactory receptors.</p>
              </div>
              <button 
                onClick={() => onNavigate && onNavigate('care-activities')} 
                className="text-xs font-bold text-zinc-950 dark:text-white hover:underline flex items-center gap-1 text-left"
              >
                <span>Start Activity</span> <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Recommended Care Tip */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-48">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-blue-500">Clinical Tip</span>
                <h5 className="text-sm font-bold text-zinc-950 dark:text-white mt-1">Hydration Balance Protocol</h5>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Add a splash of bone broth to enhance kidney function by up to 40%.</p>
              </div>
              <button 
                onClick={() => onNavigate && onNavigate('pet-care')} 
                className="text-xs font-bold text-zinc-950 dark:text-white hover:underline flex items-center gap-1 text-left"
              >
                <span>Read Protocol</span> <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Recommended Product */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-48">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-emerald-500">Nutrition Product</span>
                <h5 className="text-sm font-bold text-zinc-950 dark:text-white mt-1">Omega-3 Krill Oil Pump</h5>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Wild Antarctic krill oil supporting glossy dermal coat and cognitive health.</p>
              </div>
              <button 
                onClick={() => onNavigate && onNavigate('products')} 
                className="text-xs font-bold text-zinc-950 dark:text-white hover:underline flex items-center gap-1 text-left"
              >
                <span>View In Catalog</span> <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Recommended Veterinarian Service */}
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between h-48">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-amber-500">Specialist Care</span>
                <h5 className="text-sm font-bold text-zinc-950 dark:text-white mt-1">Dr. Sarah Jenkins Consult</h5>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">Bi-annual preventive wellness checkup and DHPP immunization slot.</p>
              </div>
              <button 
                onClick={() => onNavigate && onNavigate('veterinary')} 
                className="text-xs font-bold text-zinc-950 dark:text-white hover:underline flex items-center gap-1 text-left"
              >
                <span>Book Consult</span> <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 5. CARE JOURNEY STAGES PROGRESSION */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-6">
            <span className="text-xs font-mono font-bold uppercase text-zinc-400">Holistic Pathway</span>
            <h4 className="text-xl font-bold text-zinc-950 dark:text-white mt-0.5">Companion Care Journey</h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { stage: '1. Profile', desc: 'Vitals & ID', status: 'Completed', isDone: true },
              { stage: '2. Daily Care', desc: 'Routine Plan', status: 'In Progress', isDone: true },
              { stage: '3. Wellness', desc: 'Bi-annual Check', status: 'Active', isDone: true },
              { stage: '4. Training', desc: 'Positive Marker', status: 'Active', isDone: false },
              { stage: '5. Grooming', desc: 'Coat & Dermis', status: 'Upcoming', isDone: false },
              { stage: '6. Routine', desc: 'Lifelong Health', status: 'Goal', isDone: false }
            ].map((st, i) => (
              <div
                key={i}
                className={`p-3.5 rounded-2xl border text-center ${
                  st.isDone 
                    ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20' 
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40'
                }`}
              >
                <div className={`text-xs font-bold ${st.isDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-zinc-700 dark:text-zinc-300'}`}>
                  {st.stage}
                </div>
                <div className="text-[10px] text-zinc-400 mt-0.5">{st.desc}</div>
                <div className="mt-2 inline-block px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  {st.status}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Add New Companion Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <h3 className="text-2xl font-extrabold mb-1">Add Companion Profile</h3>
            <p className="text-xs text-zinc-500 mb-6">Create a personalized digital health profile for your pet.</p>

            <form onSubmit={handleAddPet} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Pet Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Charlie"
                    value={newPet.name}
                    onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Species</label>
                  <select
                    value={newPet.species}
                    onChange={(e) => setNewPet({ ...newPet, species: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Other">Other Companion</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Breed</label>
                  <input
                    type="text"
                    placeholder="e.g. Beagle"
                    value={newPet.breed}
                    onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Age</label>
                  <input
                    type="text"
                    placeholder="e.g. 2 Years"
                    value={newPet.age}
                    onChange={(e) => setNewPet({ ...newPet, age: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="12.5"
                    value={newPet.weight}
                    onChange={(e) => setNewPet({ ...newPet, weight: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Allergies / Sensitivities</label>
                <input
                  type="text"
                  placeholder="e.g. Grain sensitivity, Dairy"
                  value={newPet.allergies}
                  onChange={(e) => setNewPet({ ...newPet, allergies: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg hover:scale-105 transition-transform"
                >
                  Save Companion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
