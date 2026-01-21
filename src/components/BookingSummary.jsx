export default function BookingSummary({
  selectedDate,
  selectedSeats,
  totalPrice,
  onConfirm
}) {
  const isValid = selectedDate && selectedSeats.length > 0;

  return (
    <div className="booking-summary">
      <h3>Booking Summary</h3>
      <p><b>Date:</b> {selectedDate}</p>
      <p><b>Seats:</b> {selectedSeats.join(", ") || "None"}</p>
      <p><b>Total:</b> ₹{totalPrice}</p>

      <button
        className="confirm"
        disabled={!isValid}
        onClick={() => {
    alert("🎉 Booking Confirmed!");
        }}
      >
        Confirm Booking
      </button>
    </div>
  );
}
