import React, { useState } from "react";
import "./main.css";

export default function RecurringDatePicker() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [repeatType, setRepeatType] = useState("daily");
  const [interval, setInterval] = useState(1);

  return (
    <div className="container">
      <h1>Recurring Date Picker</h1>

      <div className="card">
        {/* Start Date */}
        <div>
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        {/* End Date */}
        <div>
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        {/* Repeat Type */}
        <div>
          <label>Repeat</label>
          <select
            value={repeatType}
            onChange={(e) => setRepeatType(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        {/* Interval */}
        <div>
          <label>Repeat Every</label>
          <input
            type="number"
            min="1"
            value={interval}
            onChange={(e) => setInterval(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
