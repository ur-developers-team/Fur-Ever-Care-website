import React, { useState, useRef } from 'react';
import { 
  User, Stethoscope, Building2, Heart, ArrowRight, X, Sparkles, 
  CheckCircle2, Camera, Upload, Image as ImageIcon, Trash2, Check, RefreshCw 
} from 'lucide-react';
import { useToast } from '../common/Toast';

// Curated high-res preset guardian avatars for quick selection
const PRESET_AVATARS = [
  { id: 'av-1', label: 'Classic Guardian', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80' },
  { id: 'av-2', label: 'Warm Professional', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
  { id: 'av-3', label: 'Compassionate Care', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
  { id: 'av-4', label: 'Companion Enthusiast', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
  { id: 'av-5', label: 'Veterinary Advocate', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' }
];

export function WelcomeModal({ isOpen, onClose, userProfile, onSaveProfile }) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  
  const [firstName, setFirstName] = useState(userProfile?.name || 'Ahmed');
  const [category, setCategory] = useState(userProfile?.category || 'Pet Owner');
  const [avatar, setAvatar] = useState(userProfile?.avatar || PRESET_AVATARS[0].url);
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const categories = [
    {
      id: 'Pet Owner',
      label: 'Pet Owner / Guardian',
      desc: 'Track vaccinations, daily feeding routines, wellness scores, and health logs.',
      icon: User,
      badge: 'Care Hub'
    },
    {
      id: 'Veterinarian',
      label: 'Veterinarian / Clinical Pro',
      desc: 'Access patient medical histories, manage appointment slots, and review triage records.',
      icon: Stethoscope,
      badge: 'Clinical Console'
    },
    {
      id: 'Animal Shelter',
      label: 'Shelter / Rescue Alliance',
      desc: 'Coordinate adoption drives, manage rescue listings, and share success transformations.',
      icon: Building2,
      badge: 'Shelter Network'
    }
  ];

  // Handle local file upload
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setPhotoError('');
    if (!file) return;

    // Validate file type (JPG, JPEG, PNG, WEBP)
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setPhotoError('Please select a valid image file (JPG, PNG, or WEBP).');
      showToast('Invalid file format. Please upload JPG, PNG, or WEBP.', 'error');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setPhotoError('Image size exceeds 5MB limit. Please choose a smaller photo.');
      showToast('Image is too large (max 5MB).', 'error');
      return;
    }

    // Read file and convert to Data URL for instant preview and localStorage persistence
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result;
      if (typeof result === 'string') {
        setAvatar(result);
        showToast('Profile photo updated from device!', 'success');
      }
    };
    reader.onerror = () => {
      setPhotoError('Failed to read image file. Please try another image.');
      showToast('Could not load selected photo.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (url) => {
    setAvatar(url);
    setPhotoError('');
    showToast('Selected preset portrait.', 'info');
  };

  const handleResetAvatar = () => {
    setAvatar(PRESET_AVATARS[0].url);
    setPhotoError('');
    showToast('Reset profile photo to default.', 'info');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!firstName.trim()) return;

    const updated = {
      name: firstName.trim(),
      category: category,
      avatar: avatar,
      lastLogin: new Date().toISOString()
    };

    onSaveProfile(updated);
    showToast(`Profile updated! Welcome back, ${firstName.trim()}.`, 'success');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white text-[#171717] rounded-3xl border border-[#E9DDE2] shadow-2xl overflow-y-auto max-h-[92vh] p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#777777] hover:text-[#171717] hover:bg-[#FFF5F8] transition-colors"
          aria-label="Close Profile Modal"
        >
          <X className="w-5 h-5 text-[#E85D8C]" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF5F8] border border-[#E9DDE2] text-xs font-bold uppercase font-mono text-[#E85D8C] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Profile &amp; Preferences</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#171717]">
            Guardian Profile Settings
          </h2>
          <p className="text-xs sm:text-sm text-[#555555] mt-1">
            Personalize your customer identity, customize your profile photo, and tailor your dashboard view.
          </p>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* 1. INTERACTIVE CUSTOMER PROFILE PHOTO CHANGER */}
          <div className="p-5 rounded-2xl bg-[#FFF5F8] border border-[#E9DDE2]">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-3 font-mono">
              Profile Photo
            </label>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              {/* Avatar with Hover / Click Camera Overlay */}
              <div 
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-3 border-[#E85D8C] shadow-xl group cursor-pointer shrink-0 bg-white"
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={() => setIsHoveringPhoto(true)}
                onMouseLeave={() => setIsHoveringPhoto(false)}
                title="Click to Change Photo"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
                aria-label="Change customer profile photo"
              >
                <img
                  src={avatar}
                  alt={firstName || 'Customer Avatar'}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = PRESET_AVATARS[0].url;
                  }}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Camera Overlay */}
                <div className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center text-white transition-opacity duration-200 ${
                  isHoveringPhoto ? 'opacity-100' : 'opacity-0 sm:opacity-0 group-hover:opacity-100'
                }`}>
                  <Camera className="w-6 h-6 mb-1 text-white" />
                  <span className="text-[10px] font-bold uppercase font-mono tracking-wider">Change</span>
                </div>
              </div>

              {/* Upload & Preset Options */}
              <div className="flex-1 w-full space-y-3 text-center sm:text-left">
                <div>
                  <h4 className="text-sm font-bold text-[#171717]">
                    Custom Photo Upload
                  </h4>
                  <p className="text-[11px] text-[#555555] mt-0.5">
                    Supports JPG, PNG, WEBP up to 5MB. Persists in local storage.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  {/* Hidden File Input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                    id="profile-photo-upload"
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-1.5 rounded-xl bg-[#E85D8C] hover:bg-[#C83E70] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-98"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetAvatar}
                    className="px-3 py-1.5 rounded-xl border border-[#E9DDE2] hover:bg-white text-[#555555] text-xs font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Preset Avatars Quick Strip */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-[#777777] block mb-1.5">
                    Or Choose a Preset:
                  </span>
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    {PRESET_AVATARS.map((p) => {
                      const isChosen = avatar === p.url;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => handleSelectPreset(p.url)}
                          className={`relative w-8 h-8 rounded-full overflow-hidden border-2 transition-all ${
                            isChosen
                              ? 'border-[#E85D8C] scale-110 ring-2 ring-[#E85D8C]/30'
                              : 'border-transparent hover:border-[#E9DDE2] opacity-75 hover:opacity-100'
                          }`}
                          title={p.label}
                        >
                          <img src={p.url} alt={p.label} className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {photoError && (
                  <p className="text-xs text-red-500 font-semibold mt-1">
                    {photoError}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 2. FIRST NAME INPUT */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2 font-mono">
              Customer / Guardian Name
            </label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="e.g. Ahmed, Sarah, Jordan..."
              className="w-full px-4 py-3 rounded-xl bg-[#FFF5F8] border border-[#E9DDE2] text-[#171717] placeholder-[#777777] focus:outline-none focus:ring-2 focus:ring-[#E85D8C] transition-all text-sm font-medium"
            />
          </div>

          {/* 3. USER CATEGORY SELECTION */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-3 font-mono">
              Select Your Role / Category
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {categories.map((cat) => {
                const isSelected = category === cat.id;
                const Icon = cat.icon;
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`p-4 rounded-2xl text-left border transition-all duration-200 flex items-start justify-between group ${
                      isSelected
                        ? 'border-[#E85D8C] bg-[#FFF5F8] shadow-md'
                        : 'border-[#E9DDE2] bg-white hover:bg-[#FFF5F8]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-2.5 rounded-xl shrink-0 ${
                        isSelected
                          ? 'bg-[#E85D8C] text-white'
                          : 'bg-[#FFF5F8] text-[#555555]'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-[#171717]">
                            {cat.label}
                          </h4>
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white text-[#E85D8C] border border-[#E9DDE2] font-semibold">
                            {cat.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#555555] mt-1 leading-relaxed">
                          {cat.desc}
                        </p>
                      </div>
                    </div>
                    <div className="mt-1">
                      {isSelected ? (
                        <CheckCircle2 className="w-5 h-5 text-[#E85D8C] shrink-0" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-[#E9DDE2]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-2xl bg-[#E85D8C] hover:bg-[#C83E70] text-white font-bold text-sm tracking-wide transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Save Profile Changes</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
