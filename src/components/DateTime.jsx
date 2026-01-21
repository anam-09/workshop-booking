const dates = [
  "1 Feb 2026 - 10:00 AM",
  "2 Feb 2026 - 10:00 AM",
  "3 Feb 2026 - 2:00 PM"
];

export default function DateTime({ selectedDate, setSelectedDate }) {
  return (
    <div className="date-selector">
      <h3>Select Date & Time</h3>
      <div className="date-options">
        {dates.map((date) => (
          <button
            key={date}
            className={selectedDate === date ? "active" : ""}
            onClick={() => setSelectedDate(date)}
          >
            {date}
          </button>
        ))}
      </div>
    </div>
  );
}
