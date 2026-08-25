import React, { useState, useMemo } from 'react';
import { 
  Heart, Sparkles, Filter, MapPin, Calendar, CheckCircle2, 
  ChevronRight, ArrowRight, User, X, Clock, Award, Shield 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function ShelterSection({ 
  adoptionPets = [], 
  successStories = [], 
  events = [] 
}) {
  const { showToast } = useToast();
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedPetDetail, setSelectedPetDetail] = useState(null);
  const [isAdoptionAppOpen, setIsAdoptionAppOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');

  const petTypes = ['All', 'Dog', 'Cat', 'Rabbit', 'Other'];

  const locations = useMemo(() => {
    const locs = new Set(adoptionPets.map(p => p.location));
    return ['All', ...Array.from(locs)];
  }, [adoptionPets]);

  const filteredPets = useMemo(() => {
    return adoptionPets.filter(pet => {
      const matchType = selectedType === 'All' || pet.type === selectedType;
      const matchLocation = selectedLocation === 'All' || pet.location === selectedLocation;
      return matchType && matchLocation;
    });
  }, [adoptionPets, selectedType, selectedLocation]);

  const handleApplyAdoption = (e) => {
    e.preventDefault();
    showToast(`Adoption match application for ${selectedPetDetail?.name} submitted! Our shelter concierge will contact ${applicantEmail || 'you'} within 24h.`, 'success');
    setIsAdoptionAppOpen(false);
    setSelectedPetDetail(null);
    setApplicantName('');
    setApplicantEmail('');
  };

  const handleRsvp = (eventItem) => {
    showToast(`RSVP registered for "${eventItem.title}"! We look forward to seeing you.`, 'success');
  };

  return (
    <section id="adoption" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3 font-mono">
            <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
            <span>Shelter &amp; Forever Rescue Alliance</span>
          </div>
          <h2 className="text-heading-section text-zinc-950 dark:text-white">
            Adopt a Loving Soul
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-3">
            Every animal has a story, a heart, and a dream of home. Find your companion and change a life forever.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Type Filters */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {petTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedType === type
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {type === 'All' ? 'All Rescues' : `${type}s`}
              </button>
            ))}
          </div>

          {/* Location Dropdown */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <MapPin className="w-4 h-4 text-zinc-400" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none"
            >
              {locations.map((loc, i) => (
                <option key={i} value={loc}>
                  {loc === 'All' ? 'All Sanctuary Locations' : loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Empty State */}
        {filteredPets.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-md mx-auto mb-20">
            <Heart className="w-10 h-10 mx-auto text-zinc-400 mb-3" />
            <h4 className="text-base font-bold text-zinc-950 dark:text-white">No Rescue Companions Found</h4>
            <p className="text-xs text-zinc-500 mt-1">Try resetting your pet type or location filters.</p>
            <button
              onClick={() => { setSelectedType('All'); setSelectedLocation('All'); }}
              className="mt-4 px-4 py-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Adoptable Pets Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {filteredPets.map((pet) => (
              <TiltCard key={pet.id} maxTilt={6} scale={1.02}>
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full group">
                  {/* Pet Image */}
                  <div className="relative h-72 w-full overflow-hidden bg-zinc-950">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] uppercase font-mono font-bold bg-zinc-950/80 text-white backdrop-blur-sm border border-white/20">
                        {pet.type}
                      </span>
                    </div>
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                      {pet.status}
                    </span>
                  </div>

                  {/* Pet Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono mb-1">
                        <span>{pet.breed}</span>
                        <span>{pet.age} • {pet.gender}</span>
                      </div>

                      <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                        {pet.name}
                      </h3>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
                        {pet.description}
                      </p>

                      <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{pet.location}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setSelectedPetDetail(pet)}
                        className="w-full py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs hover:scale-102 transition-transform shadow-md flex items-center justify-center gap-2"
                      >
                        <span>Meet {pet.name}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* ADOPTION SUCCESS STORIES (Editorial Layout / Carousel) */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono">
              Heartwarming Transformations
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white mt-2">
              Adoption Success Stories
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <div
                key={story.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-48 rounded-2xl overflow-hidden mb-6 bg-zinc-950">
                    <img
                      src={story.image}
                      alt={story.petName}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="text-xs font-mono text-zinc-400 mb-1">
                    Adopted: {story.adoptionDate} • {story.petType}
                  </div>

                  <h4 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                    {story.petName}
                  </h4>

                  <blockquote className="mt-3 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 text-xs italic text-zinc-700 dark:text-zinc-300 border-l-2 border-zinc-900 dark:border-white">
                    "{story.quote}"
                  </blockquote>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 leading-relaxed">
                    {story.story}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-200">
                  Family: {story.family}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EVENTS & ADOPTION DRIVES */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono">
              Community Calendar
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white mt-2">
              Upcoming Drives &amp; Wellness Camps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {evt.category}
                    </span>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                      {evt.spotsLeft} Spots Open
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-zinc-950 dark:text-white mt-2">
                    {evt.title}
                  </h4>

                  <div className="mt-3 space-y-1 text-xs text-zinc-500 font-mono">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{evt.date} • {evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{evt.location}</span>
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {evt.admission}
                  </span>
                  <button
                    onClick={() => handleRsvp(evt)}
                    className="px-5 py-2 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold hover:scale-105 transition-transform"
                  >
                    RSVP / Reserve Spot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pet Detail & Story Modal */}
      {selectedPetDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedPetDetail(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-full sm:w-1/2 h-64 sm:h-auto rounded-2xl overflow-hidden bg-zinc-950">
                <img
                  src={selectedPetDetail.image}
                  alt={selectedPetDetail.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full sm:w-1/2 flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {selectedPetDetail.type} • {selectedPetDetail.size}
                  </span>

                  <h3 className="text-2xl font-extrabold mt-2 text-zinc-950 dark:text-white">
                    {selectedPetDetail.name}
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    {selectedPetDetail.breed} • {selectedPetDetail.age} • {selectedPetDetail.gender}
                  </p>

                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
                    {selectedPetDetail.story || selectedPetDetail.description}
                  </p>

                  {/* Attributes Badges */}
                  {selectedPetDetail.attributes && (
                    <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-2 gap-2 text-[11px]">
                      {Object.entries(selectedPetDetail.attributes).map(([key, val]) => (
                        <div key={key} className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{key}: {val === true ? 'Yes' : val === false ? 'No' : val}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px]">
                    <span className="font-bold">Medical Status: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">{selectedPetDetail.healthStatus}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    onClick={() => setIsAdoptionAppOpen(true)}
                    className="w-full py-3 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg hover:scale-102 transition-transform flex items-center justify-center gap-2"
                  >
                    <Heart className="w-4 h-4 fill-current text-rose-500" />
                    <span>Apply to Adopt {selectedPetDetail.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Adoption Application Multi-Step Questionnaire Modal */}
      {isAdoptionAppOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setIsAdoptionAppOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-extrabold mb-1">Adoption Questionnaire</h3>
            <p className="text-xs text-zinc-500 mb-4">
              Match application for {selectedPetDetail?.name} ({selectedPetDetail?.breed}).
            </p>

            <form onSubmit={handleApplyAdoption} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ahmed Al-Mansoor"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="ahmed@example.com"
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Housing Type &amp; Yard</label>
                <select className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none">
                  <option>Single Family Home (Fenced Yard)</option>
                  <option>Apartment / Condominium (Nearby Parks)</option>
                  <option>Townhouse (Patio / Dog Run)</option>
                  <option>Rural / Acreage</option>
                </select>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdoptionAppOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg"
                >
                  Submit Application (Demo)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
