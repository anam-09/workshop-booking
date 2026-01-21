import { useState } from "react";
import EventDetails from "./components/EventDetails";
import DateTime from "./components/DateTime";
import SeatSelector from "./components/SeatSelector";
import BookingSummary from "./components/BookingSummary";
import "./App.css";

function App() {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const basePrice = 500;
  const handleConfirm = () => {
  setToast("🎉 Booking confirmed successfully!");
};


  return (
    <div className="container">
      <h1>Makeup Workshop Booking</h1>

      <EventDetails />

      <DateTime
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      {selectedDate && (
        <>
          <SeatSelector
            selectedSeats={selectedSeats}
            setSelectedSeats={setSelectedSeats}
          />

          <BookingSummary
            selectedDate={selectedDate}
            selectedSeats={selectedSeats}
            totalPrice={selectedSeats.length * basePrice}
            onConfirm={handleConfirm}
          />
        </>
      )}
    </div>
  );
}

export default App;
