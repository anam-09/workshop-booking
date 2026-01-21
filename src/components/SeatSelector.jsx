const rows = ["A", "B", "C"];
const seatsPerRow = 6;
const bookedSeats = ["A2", "B4"];

export default function SeatSelector({ selectedSeats, setSelectedSeats }) {
  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      if (selectedSeats.length < 5) {
        setSelectedSeats([...selectedSeats, seat]);
      } else {
        alert("You can select max 5 seats");
      }
    }
  };

  return (
    <div className="seat-selector">
      <h3>Select Seats (Max 5)</h3>
      {rows.map((row) => (
        <div key={row} className="row">
          {Array.from({ length: seatsPerRow }, (_, i) => {
            const seat = `${row}${i + 1}`;
            return (
              <button
                key={seat}
                className={`seat ${
                  bookedSeats.includes(seat) ? "booked" : ""
                } ${selectedSeats.includes(seat) ? "selected" : ""}`}
                onClick={() => toggleSeat(seat)}
                disabled={bookedSeats.includes(seat)}
              >
                {seat}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
