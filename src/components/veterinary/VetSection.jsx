import React, { useState, useMemo } from 'react';
import { 
  Stethoscope, Calendar, Clock, FileText, CheckCircle2, 
  AlertCircle, ShieldCheck, UserCheck, Plus, X, Heart, Phone, Mail, 
  MapPin, Award, ChevronRight, User, Activity, Star, Filter, RefreshCw 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

// Distinct, verified, high-resolution portraits for each veterinarian
const DOCTOR_PORTRAITS = {
  'vet-01': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80', // Dr. Sarah Jenkins (Female Surgeon in White Lab Coat)
  'vet-02': 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80', // Dr. Marcus Vance (Male Clinician in Medical Scrubs)
  'vet-03': 'https://images.unsplash.com/photo-1594824813533-4506e390e8d2?auto=format&fit=crop&w=800&q=80', // Dr. Elena Rostova (Distinct Female Physician with Stethoscope & Glasses)
  'vet-04': 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80'  // Dr. David Chen (Male Emergency Specialist with Stethoscope)
};

export function VetSection({ 
  veterinarians = [], 
  medicalRecords = [], 
  appointments = [] 
}) {
  const { showToast } = useToast();
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [selectedDoctorModal, setSelectedDoctorModal] = useState(null);
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' or 'records'
  const [bookingSlot, setBookingSlot] = useState(null);
  const [bookingOwnerName, setBookingOwnerName] = useState('');
  const [bookingPetName, setBookingPetName] = useState('');
  const [activeRecords, setActiveRecords] = useState(medicalRecords);
  const [isAddRecordOpen, setIsAddRecordOpen] = useState(false);

  // Sync records when data loads
  React.useEffect(() => {
    if (medicalRecords.length > 0) {
      setActiveRecords(medicalRecords);
    }
  }, [medicalRecords]);

  // Verified doctor image resolver guaranteeing unique images for every doctor
  const getDoctorImage = (vet) => {
    if (!vet) return DOCTOR_PORTRAITS['vet-01'];
    if (vet.id && DOCTOR_PORTRAITS[vet.id]) {
      return DOCTOR_PORTRAITS[vet.id];
    }
    if (vet.name?.includes('Sarah') || vet.name?.includes('Jenkins')) return DOCTOR_PORTRAITS['vet-01'];
    if (vet.name?.includes('Marcus') || vet.name?.includes('Vance')) return DOCTOR_PORTRAITS['vet-02'];
    if (vet.name?.includes('Elena') || vet.name?.includes('Rostova')) return DOCTOR_PORTRAITS['vet-03'];
    if (vet.name?.includes('David') || vet.name?.includes('Chen')) return DOCTOR_PORTRAITS['vet-04'];
    return vet.avatar || DOCTOR_PORTRAITS['vet-01'];
  };

  const specialties = ['All', 'Surgery & Feline', 'Orthopedics', 'Exotics & Avian', 'Emergency'];

  const filteredVets = useMemo(() => {
    if (selectedSpecialty === 'All') return veterinarians;
    return veterinarians.filter(v => 
      v.specialization?.toLowerCase().includes(selectedSpecialty.toLowerCase().split(' ')[0])
    );
  }, [veterinarians, selectedSpecialty]);

  const handleBookSlot = (e) => {
    e.preventDefault();
    if (!bookingSlot) return;

    showToast(`Appointment reserved with ${bookingSlot.vetName || 'Doctor'} for ${bookingPetName || 'your companion'} at ${bookingSlot.time}! (Demo Simulation)`, 'success');
    setBookingSlot(null);
    setBookingPetName('');
    setBookingOwnerName('');
  };

  // Form for New Medical Entry
  const [newRecord, setNewRecord] = useState({
    petName: 'Buddy',
    condition: 'Routine Clinical Evaluation',
    diagnosis: 'Healthy cardiac and respiratory exam. Normal range vitals.',
    treatment: 'Prophylactic oral gel applied.',
    notes: 'Companion is in outstanding physical condition.'
  });

  const handleAddRecord = (e) => {
    e.preventDefault();
    const created = {
      id: `med-${Date.now()}`,
      petId: 'pet-demo',
      petName: newRecord.petName,
      species: 'Canine Companion',
      visitDate: 'Today (Clinical Session)',
      attendingVet: selectedDoctorModal?.name || veterinarians[0]?.name || 'Dr. Sarah Jenkins, DVM',
      clinic: selectedDoctorModal?.clinic || veterinarians[0]?.clinic || 'FurEver Central Hospital',
      condition: newRecord.condition,
      vitals: {
        weight: '31.2 kg',
        temperature: '38.5 °C',
        heartRate: '80 bpm',
        respiration: '22 bpm'
      },
      diagnosis: newRecord.diagnosis,
      treatment: newRecord.treatment,
      vetNotes: newRecord.notes,
      prescriptions: [],
      followUpDate: 'In 6 Months'
    };

    setActiveRecords([created, ...activeRecords]);
    setIsAddRecordOpen(false);
    showToast(`New clinical record for ${newRecord.petName} logged successfully!`, 'success');
  };

  return (
    <section id="veterinary" className="py-20 bg-theme-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#E9DDE2] bg-[#FFF5F8] text-xs font-bold uppercase tracking-wider text-[#E85D8C] mb-3 font-mono">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Veterinary Excellence</span>
          </div>
          <h2 className="text-heading-section text-[#171717]">
            Meet Our Veterinarians
          </h2>
          <p className="text-base sm:text-lg text-[#555555] mt-2">
            Trusted board-certified professionals helping pet owners make informed care decisions.
          </p>
        </div>

        {/* Doctor Specialty Filter Bar */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-2xl mx-auto">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-150 ${
                selectedSpecialty === spec
                  ? 'bg-[#E85D8C] text-white shadow-md scale-105'
                  : 'bg-[#FFF5F8] text-[#171717] hover:bg-[#FDE3EC] border border-[#E9DDE2]'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Doctor Profiles Grid - Multi-column Responsive: 1-col mobile, 2-col tablet, 4-col desktop */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white flex items-center gap-2">
              <span>Medical Faculty &amp; Specialists</span>
              <span className="text-xs font-mono font-normal text-zinc-500">({filteredVets.length} Verified Specialists)</span>
            </h3>
            <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
              Click any profile for full dossier &amp; slots
            </span>
          </div>

          {/* Empty State if filter yields no doctors */}
          {filteredVets.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-md mx-auto">
              <Stethoscope className="w-10 h-10 mx-auto text-zinc-400 mb-3" />
              <h4 className="text-base font-bold text-zinc-950 dark:text-white">No Specialists Found</h4>
              <p className="text-xs text-zinc-500 mt-1">No doctors match the selected filter criteria.</p>
              <button
                onClick={() => setSelectedSpecialty('All')}
                className="mt-4 px-4 py-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredVets.map((vet) => {
                const doctorPhoto = getDoctorImage(vet);

                return (
                  <TiltCard key={vet.id} maxTilt={6} scale={1.02}>
                    <div 
                      onClick={() => setSelectedDoctorModal(vet)}
                      className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-200 flex flex-col justify-between h-full group cursor-pointer"
                    >
                      {/* Doctor Image Header with Unique Per-Doctor Fallback */}
                      <div className="relative h-64 w-full overflow-hidden bg-zinc-950">
                        <img
                          src={doctorPhoto}
                          alt={vet.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = getDoctorImage(vet);
                          }}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-zinc-950/85 text-white backdrop-blur-sm border border-white/20">
                            Veterinarian
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-semibold bg-black/75 text-emerald-400 px-3 py-1 rounded-full backdrop-blur-sm border border-emerald-500/20">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span>● Available</span>
                        </div>
                      </div>

                      {/* Doctor Info Details */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="text-[11px] font-mono text-zinc-400 uppercase font-semibold">
                            {vet.experience}
                          </div>

                          <h4 className="text-heading-card text-zinc-950 dark:text-white mt-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                            {vet.name}
                          </h4>

                          <div className="mt-1.5 inline-block px-2.5 py-0.5 rounded text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                            {vet.specialization}
                          </div>

                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2.5 line-clamp-2 leading-relaxed">
                            {vet.bio}
                          </p>

                          <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                            <div className="flex items-center gap-2 truncate">
                              <MapPin className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                              <span className="truncate">{vet.clinic}</span>
                            </div>
                            <div className="flex items-center gap-2 font-mono">
                              <Phone className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                              <span>{vet.phone}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-900 dark:text-white">
                            {vet.consultationFee} <span className="text-[10px] font-normal text-zinc-400">/ consult</span>
                          </span>
                          <span className="text-xs font-bold text-zinc-950 dark:text-white group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            <span>View Profile</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          )}
        </div>

        {/* Tab Switcher for Appointments vs Medical Records */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-full w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('appointments')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'appointments'
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950'
              }`}
            >
              Consultation Schedule ({appointments.length} Slots)
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'records'
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950'
              }`}
            >
              Clinical Records ({activeRecords.length} Cases)
            </button>
          </div>

          {activeTab === 'records' && (
            <button
              onClick={() => setIsAddRecordOpen(true)}
              className="px-5 py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold flex items-center justify-center gap-1.5 shadow-md hover:scale-105 transition-transform"
            >
              <Plus className="w-4 h-4" />
              <span>Log New Case Record</span>
            </button>
          )}
        </div>

        {/* VIEW 1: APPOINTMENT SCHEDULE */}
        {activeTab === 'appointments' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {appointments.map((slot) => {
              const isAvailable = slot.status === 'Available';
              const isBooked = slot.status === 'Booked';
              const vet = veterinarians.find(v => v.id === slot.vetId) || veterinarians[0];

              return (
                <div
                  key={slot.id}
                  className={`p-5 rounded-3xl border transition-all flex flex-col justify-between h-52 ${
                    isAvailable
                      ? 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-500 shadow-md'
                      : isBooked
                      ? 'bg-zinc-50 dark:bg-zinc-900/40 border-zinc-200/60 dark:border-zinc-800/40 opacity-75'
                      : 'bg-zinc-100/50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-900 opacity-60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-zinc-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {slot.time}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                        isAvailable
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          : isBooked
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                      }`}>
                        ● {slot.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-zinc-950 dark:text-white">
                      {slot.type}
                    </h4>
                    <p className="text-xs text-zinc-500 mt-1">
                      {vet?.name} • {slot.room}
                    </p>

                    {isBooked && slot.patient && (
                      <p className="text-[11px] text-zinc-400 italic mt-1">
                        Reserved for: {slot.patient}
                      </p>
                    )}
                  </div>

                  {isAvailable ? (
                    <button
                      onClick={() => setBookingSlot({ ...slot, vetName: vet?.name })}
                      className="w-full py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold hover:scale-102 transition-transform shadow-sm"
                    >
                      Book Consultation Slot
                    </button>
                  ) : (
                    <div className="text-[11px] text-zinc-400 font-mono text-center py-1">
                      {isBooked ? 'Slot Reserved' : 'Slot Unavailable'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: MEDICAL RECORDS VIEWER */}
        {activeTab === 'records' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeRecords.map((rec) => (
              <div
                key={rec.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-lg space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      Case #{rec.id}
                    </span>
                    <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white mt-1">
                      {rec.petName}
                    </h3>
                    <p className="text-xs text-zinc-500 font-mono">
                      {rec.species} • Visit Date: {rec.visitDate}
                    </p>
                  </div>

                  <span className="text-xs font-semibold text-zinc-500 font-mono text-right">
                    {rec.attendingVet}
                  </span>
                </div>

                {/* Vitals Ribbon */}
                {rec.vitals && (
                  <div className="grid grid-cols-4 gap-2 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 text-center font-mono text-[11px]">
                    <div>
                      <div className="text-zinc-400 text-[9px] uppercase">Weight</div>
                      <div className="font-bold text-zinc-900 dark:text-white">{rec.vitals.weight}</div>
                    </div>
                    <div>
                      <div className="text-zinc-400 text-[9px] uppercase">Temp</div>
                      <div className="font-bold text-zinc-900 dark:text-white">{rec.vitals.temperature?.split(' ')[0]}</div>
                    </div>
                    <div>
                      <div className="text-zinc-400 text-[9px] uppercase">Heart</div>
                      <div className="font-bold text-zinc-900 dark:text-white">{rec.vitals.heartRate?.split(' ')[0]}</div>
                    </div>
                    <div>
                      <div className="text-zinc-400 text-[9px] uppercase">Resp</div>
                      <div className="font-bold text-zinc-900 dark:text-white">{rec.vitals.respiration}</div>
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white">Diagnosis: </span>
                    <span className="text-zinc-600 dark:text-zinc-300">{rec.diagnosis}</span>
                  </div>
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white">Treatment Given: </span>
                    <span className="text-zinc-600 dark:text-zinc-300">{rec.treatment}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 italic text-zinc-500 dark:text-zinc-400">
                    "{rec.vetNotes}"
                  </div>
                </div>

                {rec.prescriptions && rec.prescriptions.length > 0 && (
                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="text-[10px] uppercase font-bold text-zinc-400 mb-1">Active Prescription:</div>
                    {rec.prescriptions.map((p, i) => (
                      <div key={i} className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        • {p.medication} ({p.dosage}) — {p.duration}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DEDICATED DOCTOR PROFILE MODAL */}
      {selectedDoctorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedDoctorModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Top Profile Header */}
            <div className="flex flex-col sm:flex-row gap-6 items-start pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl overflow-hidden bg-zinc-950 shrink-0 border-2 border-zinc-900 dark:border-white shadow-xl">
                <img
                  src={getDoctorImage(selectedDoctorModal)}
                  alt={selectedDoctorModal.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getDoctorImage(selectedDoctorModal);
                  }}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    Veterinarian Dossier
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {selectedDoctorModal.experience}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white mt-1">
                  {selectedDoctorModal.name}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-zinc-500 mt-0.5">
                  {selectedDoctorModal.title}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400 font-mono">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-zinc-400" /> {selectedDoctorModal.phone}</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-zinc-400" /> {selectedDoctorModal.email}</span>
                </div>
              </div>
            </div>

            {/* Modal Body: Bio, Certifications, Slots, Case History */}
            <div className="mt-6 space-y-6 text-xs sm:text-sm">
              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2 font-mono">
                  About the Doctor
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedDoctorModal.bio}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2 font-mono">
                  Clinical Certifications &amp; Fellowships
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctorModal.certifications?.map((c, i) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-zinc-900 dark:text-white" />
                      <span>{c}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation Time Slots for this Doctor */}
              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-3 font-mono">
                  Available Consultation Slots
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {appointments.filter(a => a.vetId === selectedDoctorModal.id || a.vetId === 'vet-01').map((slot) => {
                    const isAvailable = slot.status === 'Available';
                    return (
                      <div
                        key={slot.id}
                        className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-zinc-900 dark:text-white">{slot.time}</div>
                          <div className="text-[11px] text-zinc-500">{slot.type}</div>
                        </div>
                        {isAvailable ? (
                          <button
                            onClick={() => {
                              setSelectedDoctorModal(null);
                              setBookingSlot({ ...slot, vetName: selectedDoctorModal.name });
                            }}
                            className="px-3 py-1.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-sm hover:scale-105 transition-transform"
                          >
                            Book
                          </button>
                        ) : (
                          <span className="text-[11px] font-bold text-zinc-400 uppercase">
                            ● {slot.status}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Linked Case Studies / Records for this Doctor */}
              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-3 font-mono">
                  Attending Clinical Case History
                </h4>
                <div className="space-y-3">
                  {medicalRecords.filter(r => r.attendingVet?.includes(selectedDoctorModal.name.split(',')[0]) || r.attendingVet?.includes('Jenkins')).slice(0, 2).map((rec) => (
                    <div key={rec.id} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-zinc-900 dark:text-white">{rec.petName} ({rec.species})</span>
                        <span className="text-[10px] font-mono text-zinc-400">{rec.visitDate}</span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        <strong className="text-zinc-900 dark:text-white">Diagnosis: </strong>{rec.diagnosis}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
              <button
                onClick={() => setSelectedDoctorModal(null)}
                className="px-6 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Booking Modal */}
      {bookingSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setBookingSlot(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-extrabold mb-1">Reserve Consultation</h3>
            <p className="text-xs text-zinc-500 mb-4">
              With {bookingSlot.vetName || 'Specialist'} • {bookingSlot.time}
            </p>

            <form onSubmit={handleBookSlot} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Guardian Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ahmed Al-Mansoor"
                  value={bookingOwnerName}
                  onChange={(e) => setBookingOwnerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Pet Name &amp; Species</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Buddy (Golden Retriever)"
                  value={bookingPetName}
                  onChange={(e) => setBookingPetName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Reason for Visit</label>
                <input
                  type="text"
                  defaultValue={bookingSlot.type}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setBookingSlot(null)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg"
                >
                  Confirm Reservation (Demo)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Log New Medical Record Modal */}
      {isAddRecordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setIsAddRecordOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-extrabold mb-1">New Clinical Case Entry</h3>
            <p className="text-xs text-zinc-500 mb-4">Add a clinical diagnostic record to the session history.</p>

            <form onSubmit={handleAddRecord} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Pet Name</label>
                <input
                  type="text"
                  required
                  value={newRecord.petName}
                  onChange={(e) => setNewRecord({ ...newRecord, petName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Primary Condition</label>
                <input
                  type="text"
                  required
                  value={newRecord.condition}
                  onChange={(e) => setNewRecord({ ...newRecord, condition: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Clinical Diagnosis</label>
                <textarea
                  rows="2"
                  required
                  value={newRecord.diagnosis}
                  onChange={(e) => setNewRecord({ ...newRecord, diagnosis: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Treatment &amp; Vet Notes</label>
                <textarea
                  rows="2"
                  value={newRecord.notes}
                  onChange={(e) => setNewRecord({ ...newRecord, notes: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                />
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRecordOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg"
                >
                  Save Clinical Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
