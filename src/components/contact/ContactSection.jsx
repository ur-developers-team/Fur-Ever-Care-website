import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useToast } from '../common/Toast';

export function ContactSection({ xmlConfig = {} }) {
  const { showToast } = useToast();
  const appInfo = xmlConfig.appInfo || {};
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('General Concierge Inquiry');
  const [formMessage, setFormMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formMessage.trim()) return;
    setSentSuccess(true);
    showToast('Inquiry transmitted! Our veterinary concierge will reply within 4 business hours.', 'success');
  };

  return (
    <section id="contact" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3">
            <Phone className="w-3.5 h-3.5" />
            <span>Veterinary Concierge &amp; Support</span>
          </div>
          <h2 className="text-heading-section text-zinc-950 dark:text-white">
            Connect With Our Team
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-3">
            Whether you require clinical appointment support, shelter partnership details, or general guidance, our team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Details & Interactive Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                Headquarters &amp; Central Pavilion
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-white">Physical Address</div>
                    <div className="text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {appInfo.headquarters || '450 Medical Arts Boulevard, Central Metro, CA 94103'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-white">Emergency Hotline</div>
                    <div className="text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">
                      {appInfo.emergencyLine || '+1 (800) 555-9911'} (24/7 Dispatch)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-white">Direct Concierge Email</div>
                    <div className="text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">
                      {appInfo.supportEmail || 'concierge@furevercare.org'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-zinc-900 dark:text-white">Operating Hours</div>
                    <div className="text-zinc-500 dark:text-zinc-400 mt-0.5">
                      General Clinic: Mon – Sat 08:00 – 20:00 <br />
                      Emergency Trauma: 24 Hours / 365 Days
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 h-44 relative flex flex-col items-center justify-center text-center p-4">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 flex items-center justify-center mb-2 shadow-md">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-zinc-900 dark:text-white">FurEver Central Medical Arts Pavilion</div>
                <div className="text-[10px] text-zinc-500 font-mono mt-0.5">37.7749° N, 122.4194° W (GPS Active)</div>
                <div className="mt-2 text-[10px] px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono">
                  Google Maps Telemetry Integrated
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Concierge Form (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
            <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mb-2">
              Send a Clinical or Partnership Message
            </h3>
            <p className="text-xs text-zinc-500 mb-6">
              Our direct inquiry pipeline routes directly to duty triage supervisors and shelter coordinators.
            </p>

            {sentSuccess ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-zinc-950 dark:text-white">Message Transmitted</h4>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Thank you, {formName}. A confirmation has been logged to your current session.
                </p>
                <button
                  onClick={() => {
                    setSentSuccess(false);
                    setFormMessage('');
                  }}
                  className="mt-4 px-5 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 text-xs font-bold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ahmed Al-Mansoor"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="ahmed@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Inquiry Subject</label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none"
                  >
                    <option>General Concierge Inquiry</option>
                    <option>Clinical Appointment Questions</option>
                    <option>Shelter Adoption &amp; Foster Application</option>
                    <option>Accreditation &amp; Partnership Opportunity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-500 mb-1">Message Content</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="How may our veterinary and companion team assist you today?"
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg hover:scale-101 transition-transform flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Concierge Transmission</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
