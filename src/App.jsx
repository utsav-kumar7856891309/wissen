import React, { useState } from "react";
import SeatGrid from "./components/SeatGrid";
import BookingInfo from "./components/BookingInfo";
import "./styles.css";

function App() {
  const [bookedSeats, setBookedSeats] = useState([]);

  const handleSeatClick = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) {
      // remove booking
      setBookedSeats(bookedSeats.filter(s => s !== seatNumber));
    } else {
      // add booking
      setBookedSeats([...bookedSeats, seatNumber]);
    }
  };

  return (
    <div className="container">
      <h1>Seat Booking System</h1>

      <SeatGrid
        bookedSeats={bookedSeats}
        onSeatClick={handleSeatClick}
      />

      <BookingInfo bookedSeats={bookedSeats} />
    </div>
  );
}

export default App;