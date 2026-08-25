import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Filter, Plus, CheckCircle2, ChevronRight } from 'lucide-react';
import { useToast } from '../common/Toast';

export function CareCalendarSection({ calendarData = [] }) {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Health', 'Grooming', 'Appointments', 'Events'];

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return calendarData;
    return calendarData.filter(e => e.category === selectedCategory);
  }, [calendarData, selectedCategory]);

  const handleSyncCalendar = (eventItem) => {
    showToast(`"${eventItem.title}" synchronized to your local calendar (Demo)!`, 'info');
  };

  return (
    <section id="care-calendar" className="py-20 bg-theme-bg border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2.5 font-mono">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Telemetry Schedule</span>
            </div>
            <h2 className="text-heading-section text-zinc-950 dark:text-white">
              Companion Care Calendar
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              Centralized schedule for preventive vaccinations, grooming sessions, clinical consultations, and local rescue drives.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  {/* Date Block */}
                  <div className="w-14 h-14 rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 flex flex-col items-center justify-center font-mono shrink-0 shadow-md">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{evt.month}</span>
                    <span className="text-xl font-black leading-none">{evt.dayNumber}</span>
                  </div>

                  <div className="text-right">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {evt.category}
                    </span>
                    <div className="text-[10px] font-mono text-zinc-400 mt-1 font-semibold">
                      {evt.status}
                    </div>
                  </div>
                </div>

                <h4 className="text-base font-bold text-zinc-950 dark:text-white">
                  {evt.title}
                </h4>

                <div className="mt-3 space-y-1.5 text-xs text-zinc-500 font-mono">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 leading-relaxed">
                  {evt.notes}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <button
                  onClick={() => handleSyncCalendar(evt)}
                  className="w-full py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Sync to Calendar</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
