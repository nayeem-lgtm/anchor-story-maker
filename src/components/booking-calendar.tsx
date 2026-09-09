import { useMemo, useState } from "react";

import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import {
  CaretLeft,
  CaretRight,
  CalendarBlank,
  Clock,
  CheckCircle,
  VideoCamera,
} from "@phosphor-icons/react/dist/ssr";

const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function BookingCalendar() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const canGoBack = year > today.getFullYear() || month > today.getMonth();

  const isDisabled = (d: Date) => {
    const weekend = d.getDay() === 0 || d.getDay() === 6;
    return weekend || d.getTime() < today.getTime();
  };

  if (booked && selectedDate && selectedSlot) {
    return (
      <BentoCard className="mt-12 px-6 py-16 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-keppel-400)]/15 text-[var(--color-keppel-400)]">
          <CheckCircle size={30} weight="fill" />
        </span>
        <h3 className="mt-5 text-2xl font-bold text-[var(--color-baltic-sea-100)]">
          Your call is booked
        </h3>
        <p className="mt-3 text-[var(--color-baltic-sea-400)]">
          {selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}{" "}
          at {selectedSlot} (PT). We'll email {email || "you"} a confirmation and meeting link.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setBooked(false);
            setSelectedSlot(null);
          }}
          className="mt-8 rounded-full border-[var(--color-baltic-sea-700)] bg-transparent px-6 text-[var(--color-baltic-sea-200)] hover:bg-[var(--color-baltic-sea-800)]"
        >
          Book another time
        </Button>
      </BentoCard>
    );
  }

  return (
    <BentoCard className="mt-12 overflow-hidden p-0">
      <div className="grid gap-0 lg:grid-cols-[1.1fr_1fr]">
        {/* Calendar */}
        <div className="border-b border-[var(--color-baltic-sea-800)]/70 p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-keppel-400)]">
            <CalendarBlank size={14} weight="fill" />
            Book a time
          </div>
          <h3 className="mt-2 text-2xl font-bold text-[var(--color-baltic-sea-100)]">
            Pick a day that works
          </h3>
          <p className="mt-2 text-sm text-[var(--color-baltic-sea-400)]">
            30-minute intro call with our media team. Weekdays, 9:00 AM – 4:30 PM Pacific.
          </p>

          <div className="mt-7 flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canGoBack}
              onClick={() => setCursor(new Date(year, month - 1, 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-baltic-sea-800)] text-[var(--color-baltic-sea-300)] transition-colors hover:border-[var(--color-keppel-400)] hover:text-[var(--color-keppel-400)] disabled:opacity-30 disabled:hover:border-[var(--color-baltic-sea-800)] disabled:hover:text-[var(--color-baltic-sea-300)]"
            >
              <CaretLeft size={16} weight="bold" />
            </button>
            <p className="text-sm font-semibold text-[var(--color-baltic-sea-100)]">
              {MONTHS[month]} {year}
            </p>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setCursor(new Date(year, month + 1, 1))}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-baltic-sea-800)] text-[var(--color-baltic-sea-300)] transition-colors hover:border-[var(--color-keppel-400)] hover:text-[var(--color-keppel-400)]"
            >
              <CaretRight size={16} weight="bold" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
            {DAY_LABELS.map((d) => (
              <span
                key={d}
                className="py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-baltic-sea-400)]"
              >
                {d}
              </span>
            ))}
            {cells.map((d, i) => {
              if (!d) return <span key={`e${i}`} />;
              const disabled = isDisabled(d);
              const active = selectedDate?.getTime() === d.getTime();
              const isToday = d.getTime() === today.getTime();
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setSelectedDate(d);
                    setSelectedSlot(null);
                  }}
                  className={[
                    "aspect-square rounded-xl border text-sm font-medium transition-all duration-200",
                    disabled
                      ? "cursor-not-allowed border-transparent text-[var(--color-baltic-sea-400)]/40"
                      : active
                        ? "border-[var(--color-keppel-400)] bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] shadow-md shadow-[var(--color-keppel-400)]/25"
                        : "border-[var(--color-baltic-sea-800)] text-[var(--color-baltic-sea-100)] hover:-translate-y-0.5 hover:border-[var(--color-keppel-400)] hover:text-[var(--color-keppel-400)]",
                    !active && isToday ? "ring-1 ring-[var(--color-keppel-400)]/40" : "",
                  ].join(" ")}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slots + confirm */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-keppel-400)]">
            <Clock size={14} weight="fill" />
            Available times
          </div>
          <p className="mt-2 text-sm text-[var(--color-baltic-sea-400)]">
            {selectedDate
              ? selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })
              : "Select a day to see open slots."}
          </p>

          {selectedDate && (
            <>
              <div className="mt-5 grid max-h-64 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                {SLOTS.map((s) => {
                  const active = selectedSlot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSlot(s)}
                      className={[
                        "rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        active
                          ? "border-[var(--color-keppel-400)] bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)]"
                          : "border-[var(--color-baltic-sea-800)] text-[var(--color-baltic-sea-100)] hover:border-[var(--color-keppel-400)] hover:text-[var(--color-keppel-400)]",
                      ].join(" ")}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[var(--color-baltic-sea-800)] bg-transparent px-4 py-3 text-sm text-[var(--color-baltic-sea-100)] outline-none placeholder:text-[var(--color-baltic-sea-400)] focus:border-[var(--color-keppel-400)]"
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Work email"
                  className="w-full rounded-xl border border-[var(--color-baltic-sea-800)] bg-transparent px-4 py-3 text-sm text-[var(--color-baltic-sea-100)] outline-none placeholder:text-[var(--color-baltic-sea-400)] focus:border-[var(--color-keppel-400)]"
                />
              </div>

              <Button
                disabled={!selectedSlot || !name.trim() || !email.trim()}
                onClick={() => setBooked(true)}
                className="mt-5 w-full rounded-full bg-[var(--color-keppel-400)] py-3 h-auto text-sm text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] disabled:opacity-40"
              >
                Confirm booking
              </Button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[var(--color-baltic-sea-400)]">
                <VideoCamera size={14} weight="fill" />
                30 min · Google Meet link sent by email
              </p>
            </>
          )}
        </div>
      </div>
    </BentoCard>
  );
}
