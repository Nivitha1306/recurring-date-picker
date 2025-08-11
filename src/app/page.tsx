// src/app/page.tsx
"use client";
import { RecurrenceProvider } from "./context/RecurrenceContext";
import DatePicker from "./components/DatePicker";
import RecurrenceOptions from "./components/RecurrenceOptions";
import CalendarPreview from "./components/CalendarPreview";
import RruleExportImport from "./components/RruleExportImport";
import ThemeToggle from "./components/ThemeToggle";

export default function Page() {
  return (
    <RecurrenceProvider>
      <main className="container">
        <h1 className="title">Recurring Date Picker</h1>

        <ThemeToggle />

        <DatePicker />
        <RecurrenceOptions />
        <CalendarPreview />
        <RruleExportImport />

        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={() => alert("Save clicked (stub)")} aria-label="Save recurrence">
            Save Recurrence
          </button>
        </div>
      </main>
    </RecurrenceProvider>
  );
}
