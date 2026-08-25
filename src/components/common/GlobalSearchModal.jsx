import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, ShoppingBag, Stethoscope, Heart, Sparkles, BookOpen, ArrowRight } from 'lucide-react';

export function GlobalSearchModal({ isOpen, onClose, onSelectResult }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [allData, setAllData] = useState({
    products: [],
    vets: [],
    adoptionPets: [],
    tips: []
  });

  // Load datasets for search index
  useEffect(() => {
    Promise.all([
      fetch('/data/products.json').then(r => r.json()).catch(() => []),
      fetch('/data/veterinarians.json').then(r => r.json()).catch(() => []),
      fetch('/data/adoptionPets.json').then(r => r.json()).catch(() => []),
      fetch('/data/careTips.json').then(r => r.json()).catch(() => ({}))
    ]).then(([products, vets, adoptionPets, careTips]) => {
      // Flatten care tips
      const flattenedTips = [
        ...(careTips.feeding || []).map(f => ({ id: f.id, title: `Feeding: ${f.stage}`, text: f.overview, section: 'pet-care' })),
        ...(careTips.grooming || []).map(g => ({ id: g.id, title: `Grooming: ${g.title}`, text: g.steps?.join(' '), section: 'pet-care' })),
        ...(careTips.health || []).map(h => ({ id: h.id, title: `Health: ${h.category}`, text: h.summary, section: 'pet-care' })),
        ...(careTips.training || []).map(t => ({ id: t.id, title: `Training: ${t.title}`, text: t.method?.join(' '), section: 'pet-care' })),
      ];

      setAllData({
        products: products || [],
        vets: vets || [],
        adoptionPets: adoptionPets || [],
        tips: flattenedTips
      });
    });
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Compute filtered search results
  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return [];

    const results = [];

    // Products
    allData.products.forEach(p => {
      if (p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)) {
        results.push({
          type: 'product',
          category: 'Products',
          icon: <ShoppingBag className="w-4 h-4 text-[#E85D8C]" />,
          title: p.name,
          subtitle: `$${p.price.toFixed(2)} • ${p.category}`,
          targetSection: 'products',
          item: p
        });
      }
    });

    // Veterinarians
    allData.vets.forEach(v => {
      if (v.name.toLowerCase().includes(query) || v.specialization.toLowerCase().includes(query) || v.clinic.toLowerCase().includes(query)) {
        results.push({
          type: 'vet',
          category: 'Veterinary',
          icon: <Stethoscope className="w-4 h-4 text-[#E85D8C]" />,
          title: v.name,
          subtitle: `${v.specialization} • ${v.clinic}`,
          targetSection: 'veterinary',
          item: v
        });
      }
    });

    // Adoption Pets
    allData.adoptionPets.forEach(pet => {
      if (pet.name.toLowerCase().includes(query) || pet.breed.toLowerCase().includes(query) || pet.type.toLowerCase().includes(query) || pet.description.toLowerCase().includes(query)) {
        results.push({
          type: 'adoption',
          category: 'Adoption',
          icon: <Heart className="w-4 h-4 text-[#E85D8C]" />,
          title: `${pet.name} (${pet.breed})`,
          subtitle: `${pet.age} • ${pet.location}`,
          targetSection: 'adoption',
          item: pet
        });
      }
    });

    // Care Tips
    allData.tips.forEach(t => {
      if (t.title.toLowerCase().includes(query) || t.text.toLowerCase().includes(query)) {
        results.push({
          type: 'tip',
          category: 'Pet Care Guide',
          icon: <BookOpen className="w-4 h-4 text-[#E85D8C]" />,
          title: t.title,
          subtitle: t.text.slice(0, 70) + '...',
          targetSection: 'pet-care',
          item: t
        });
      }
    });

    return results.slice(0, 10);
  }, [searchTerm, allData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-md transition-opacity">
      <div className="relative w-full max-w-2xl bg-white text-[#171717] rounded-3xl border border-[#E9DDE2] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E9DDE2] bg-[#FFF5F8]">
          <Search className="w-5 h-5 text-[#E85D8C] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search products, adoptable pets, veterinarians, care guides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-[#171717] placeholder-[#777777] text-base focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-[#777777] hover:text-[#171717] rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs uppercase font-mono tracking-widest px-2.5 py-1 rounded bg-white text-[#555555] hover:bg-[#FFF5F8] border border-[#E9DDE2]"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-2">
          {!searchTerm && (
            <div className="py-12 text-center text-[#777777]">
              <Sparkles className="w-8 h-8 mx-auto mb-3 text-[#E85D8C] opacity-75" />
              <p className="text-sm font-medium text-[#171717]">Type any keyword to search across the entire FurEver ecosystem</p>
              <p className="text-xs text-[#777777] mt-1">E.g., "Golden", "Salmon kibble", "Dr. Jenkins", "Vaccination", "Heimlich"</p>
            </div>
          )}

          {searchTerm && searchResults.length === 0 && (
            <div className="py-12 text-center text-[#777777]">
              <p className="text-sm font-medium text-[#171717]">No results found for "{searchTerm}"</p>
              <p className="text-xs text-[#777777] mt-1">Try adjusting your spelling or searching for a broader category</p>
            </div>
          )}

          {searchResults.map((result, idx) => (
            <button
              key={idx}
              onClick={() => {
                onSelectResult(result);
                onClose();
              }}
              className="w-full text-left p-3.5 rounded-2xl bg-[#FFF5F8] hover:bg-[#FDE3EC] transition-all duration-200 border border-[#E9DDE2] hover:border-[#E85D8C] flex items-center justify-between group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2 rounded-xl bg-white border border-[#E9DDE2] shrink-0">
                  {result.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-semibold text-[#E85D8C] font-mono tracking-wider">
                      {result.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-[#171717] truncate group-hover:text-[#E85D8C]">
                    {result.title}
                  </h4>
                  <p className="text-xs text-[#555555] truncate">
                    {result.subtitle}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#777777] group-hover:text-[#E85D8C] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
            </button>
          ))}
        </div>

        {/* Footer Hint */}
        <div className="p-3 bg-white border-t border-[#E9DDE2] text-[11px] text-[#777777] flex items-center justify-between">
          <span>Search across 4 unified modules</span>
          <span className="font-mono text-[#E85D8C] font-semibold">FurEver Core Engine</span>
        </div>
      </div>
    </div>
  );
}
