"use client";

import { useState } from "react";

const monthLabel = new Intl.DateTimeFormat("es-UY", { month: "long", year: "numeric", timeZone: "UTC" });
const dayLabel = new Intl.DateTimeFormat("es-UY", { dateStyle: "full", timeZone: "UTC" });
const weekdays = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];

type CalendarProps = {
  availableDays: Set<string>;
  firstMonth: string;
  lastMonth: string;
  selectedDay: string;
  onSelect: (day: string) => void;
};

export function WorkshopCalendar({ availableDays, firstMonth, lastMonth, selectedDay, onSelect }: CalendarProps) {
  const [month, setMonth] = useState(() => [...availableDays].sort()[0]?.slice(0, 7) ?? firstMonth);
  const [year, monthNumber] = month.split("-").map(Number);
  const first = new Date(Date.UTC(year, monthNumber - 1, 1));
  const dayCount = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const leadingSpaces = (first.getUTCDay() + 6) % 7;

  function changeMonth(delta: number) {
    const next = new Date(Date.UTC(year, monthNumber - 1 + delta, 1));
    setMonth(next.toISOString().slice(0, 7));
    onSelect("");
  }

  return (
    <section className="workshop-calendar" aria-label="Calendario de talleres">
      <div className="workshop-month">
        <button type="button" aria-label="Mes anterior" disabled={month <= firstMonth} onClick={() => changeMonth(-1)}>‹</button>
        <strong aria-live="polite">{monthLabel.format(first)}</strong>
        <button type="button" aria-label="Mes siguiente" disabled={month >= lastMonth} onClick={() => changeMonth(1)}>›</button>
      </div>
      <div className="workshop-days">
        {weekdays.map(name => <span className="weekday" key={name} aria-hidden="true">{name}</span>)}
        {Array.from({ length: dayCount }, (_, i) => {
          const key = month + "-" + String(i + 1).padStart(2, "0");
          const available = availableDays.has(key);
          return <button
            key={key}
            type="button"
            disabled={!available}
            style={i === 0 ? { gridColumnStart: leadingSpaces + 1 } : undefined}
            aria-pressed={key === selectedDay}
            aria-label={dayLabel.format(new Date(key)) + (available ? ", con turnos" : ", sin turnos disponibles")}
            onClick={() => onSelect(key)}
          >{i + 1}</button>;
        })}
      </div>
      <p className="workshop-legend">Días con turnos disponibles</p>
    </section>
  );
}
