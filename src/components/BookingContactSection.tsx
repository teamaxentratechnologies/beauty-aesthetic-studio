import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { STUDIO_CONTACT, STUDIO_SERVICES } from '../data/studioConfig';

interface SavedEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredWindow: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'beauty_last_enquiry_v1';

interface BookingContactSectionProps {
  selectedTreatmentTitle?: string;
}

export const BookingContactSection: React.FC<BookingContactSectionProps> = ({
  selectedTreatmentTitle,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(
    selectedTreatmentTitle || STUDIO_SERVICES[0].title,
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('Morning (10:00 — 13:00)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (selectedTreatmentTitle) {
      setTreatment(selectedTreatmentTitle);
      setSubmitted(null);
    }
  }, [selectedTreatmentTitle]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedEnquiry;
        if (parsed?.id && parsed?.fullName) {
          setSubmitted(parsed);
        }
      }
    } catch {
      // Ignore storage read errors safely
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid contact or WhatsApp number.');
      return;
    }

    const record: SavedEnquiry = {
      id: `BTY-${String(Date.now()).slice(-4)}`,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      treatment,
      preferredDate: preferredDate || 'Flexible',
      preferredWindow,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage write errors
    }

    setSubmitted(record);
  };

  const handleReset = () => {
    setSubmitted(null);
    setError('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const buildWhatsAppHref = (record?: SavedEnquiry | null) => {
    const message = record
      ? `Hello BEAUTY Aesthetic Studio, I would like to request a consultation for ${record.treatment} (${record.preferredDate}, ${record.preferredWindow}). Name: ${record.fullName}. Reference: ${record.id}.`
      : `Hello BEAUTY Aesthetic Studio, I would like to enquire about ${treatment}.`;
    return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;
  };

  const handleCopyAddress = async () => {
    const fullAddress = `${STUDIO_CONTACT.addressLine1}, ${STUDIO_CONTACT.addressLine2}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#EAE2D6] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Appointment Booking / Enquiry Form */}
          <div className="lg:col-span-7" data-reveal-up="true">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Appointments &amp; Enquiries
            </p>
            <h2
              className="mt-4 font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[#2B231D]"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
            >
              Reserve your{' '}
              <span className="italic text-[#755736]">private visit.</span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.68] text-[#4E4137]">
              Submit an enquiry below to compose your consultation request. Our
              studio confirms availability directly by message or email.
            </p>

            {submitted ? (
              <div className="mt-10 border border-[#2B231D]/15 bg-[#F9F6F0] p-8 md:p-10">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#755736] uppercase">
                  <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>Enquiry Saved · {submitted.id}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl text-[#2B231D]">
                  Thank you, {submitted.fullName}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B4C40]">
                  Your draft request is prepared locally for preview. Once your
                  studio WhatsApp or booking backend is connected, guests can
                  send requests directly in one tap.
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-[#2B231D]/12 py-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#68584B]">Treatment</dt>
                    <dd className="mt-1 font-medium text-[#2B231D]">
                      {submitted.treatment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68584B]">Preferred timing</dt>
                    <dd className="mt-1 font-medium text-[#2B231D]">
                      {submitted.preferredDate} · {submitted.preferredWindow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68584B]">Contact</dt>
                    <dd className="mt-1 font-medium text-[#2B231D]">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68584B]">Email</dt>
                    <dd className="mt-1 font-medium text-[#2B231D]">
                      {submitted.email}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppHref(submitted)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#2B231D] bg-[#2B231D] px-6 py-3.5 text-xs font-medium tracking-[0.12em] text-[#F9F6F0] uppercase transition-colors hover:bg-[#87663D] hover:border-[#87663D]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="editorial-link py-2 text-xs font-medium tracking-[0.08em] text-[#2B231D] uppercase"
                  >
                    Start another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-10 space-y-6 bg-[#F9F6F0] p-6 sm:p-8 md:p-10"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] placeholder:text-[#8E7D6E] focus:border-[#87663D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+00 000 000 0000"
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] placeholder:text-[#8E7D6E] focus:border-[#87663D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] placeholder:text-[#8E7D6E] focus:border-[#87663D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Treatment of Interest
                    </label>
                    <select
                      id="booking-treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] focus:border-[#87663D] focus:outline-none"
                    >
                      {STUDIO_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title} ({s.duration})
                        </option>
                      ))}
                      <option value="General Studio Consultation">
                        General Studio Consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] focus:border-[#87663D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-window"
                      className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                    >
                      Preferred Time Window
                    </label>
                    <select
                      id="booking-window"
                      value={preferredWindow}
                      onChange={(e) => setPreferredWindow(e.target.value)}
                      className="mt-2 w-full border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] focus:border-[#87663D] focus:outline-none"
                    >
                      <option>Morning (10:00 — 13:00)</option>
                      <option>Afternoon (13:00 — 16:30)</option>
                      <option>Late Afternoon (16:30 — 19:00)</option>
                      <option>Flexible Timing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium tracking-[0.1em] text-[#4E4137] uppercase"
                  >
                    Notes or Preferences (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any questions, sensitivities, or preferred scheduling details."
                    className="mt-2 w-full resize-none border-b border-[#2B231D]/25 bg-transparent py-3 text-[15px] text-[#2B231D] placeholder:text-[#8E7D6E] focus:border-[#87663D] focus:outline-none"
                  />
                </div>

                {error ? (
                  <p role="alert" className="text-sm font-medium text-[#8B2E2E]">
                    {error}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <MagneticButton
                    type="submit"
                    cursorLabel="Send"
                    className="rounded-none border border-[#2B231D] bg-[#2B231D] px-8 py-4 text-xs font-medium tracking-[0.14em] text-[#F9F6F0] uppercase transition-colors duration-300 hover:bg-[#87663D] hover:border-[#87663D]"
                  >
                    Request Appointment
                  </MagneticButton>

                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-xs font-medium tracking-[0.08em] text-[#2B231D] uppercase"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Location & Contact Information */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-8" data-reveal-up="true">
            <div className="space-y-10">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
                  Location &amp; Contact
                </p>
                <h3 className="mt-4 font-serif text-3xl font-normal text-[#2B231D]">
                  Visit the sanctuary
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#5B4C40]">
                  {STUDIO_CONTACT.note}
                </p>
              </div>

              <div className="divide-y divide-[#2B231D]/14 border-y border-[#2B231D]/14">
                <div className="flex items-start justify-between gap-4 py-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#87663D]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.1em] text-[#68584B] uppercase">
                        Studio Address
                      </p>
                      <p className="mt-1.5 text-[15px] text-[#2B231D]">
                        {STUDIO_CONTACT.addressLine1}
                        <br />
                        {STUDIO_CONTACT.addressLine2}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#68584B] transition-colors hover:text-[#2B231D] whitespace-nowrap shrink-0"
                    aria-label="Copy placeholder studio address"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#755736]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#87663D]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.1em] text-[#68584B] uppercase">
                      Telephone &amp; WhatsApp
                    </p>
                    <p className="mt-1.5 text-[15px] text-[#2B231D]">
                      <a href={STUDIO_CONTACT.phoneHref} className="editorial-link">
                        {STUDIO_CONTACT.phoneDisplay}
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-[#68584B]">
                      {STUDIO_CONTACT.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#87663D]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.1em] text-[#68584B] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="editorial-link mt-1.5 text-[15px] text-[#2B231D]"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <Instagram className="mt-1 h-4 w-4 shrink-0 text-[#87663D]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-[0.1em] text-[#68584B] uppercase">
                      Instagram
                    </p>
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link mt-1.5 text-[15px] text-[#2B231D]"
                    >
                      {STUDIO_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#68584B] uppercase">
                  Opening Hours
                </p>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {STUDIO_CONTACT.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4 border-b border-[#2B231D]/10 pb-2.5"
                    >
                      <dt className="text-[#2B231D]">{row.days}</dt>
                      <dd className="tabular-nums text-[#5B4C40]">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
