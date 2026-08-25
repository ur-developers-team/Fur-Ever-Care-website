import React from 'react';
import { Heart, Camera, Calendar, Sparkles } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function PetMemoryWall({ memories = [] }) {
  return (
    <section id="memory-wall" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2.5 font-mono">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Forever Moments Gallery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
            Cherished Pet Memories
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Celebrating the unrepeatable milestones, quiet sunbeams, and joyful adventures of our animal companions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {memories.map((mem) => (
            <TiltCard key={mem.id} maxTilt={6} scale={1.02}>
              <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full group">
                <div className="relative h-56 w-full overflow-hidden bg-zinc-950">
                  <img
                    src={mem.image}
                    alt={mem.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-black/80 text-white backdrop-blur-sm">
                    {mem.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded text-[10px] font-mono text-zinc-300 bg-black/70 backdrop-blur-sm">
                    {mem.date}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-zinc-400 uppercase">
                      Companion: {mem.petName}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white mt-1">
                      {mem.title}
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2.5 leading-relaxed italic">
                      "{mem.story}"
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span>FurEver Archive</span>
                    <Heart className="w-3.5 h-3.5 fill-current text-zinc-900 dark:text-white" />
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
