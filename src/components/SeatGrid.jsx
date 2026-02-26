import React from "react";
import Seat from "./Seat";

const SeatGrid = ({ bookedSeats, onSeatClick }) => {
  const seats = Array.from({ length: 50 }, (_, i) => i + 1);

  return (
    <div className="grid">
      {seats.map((seat) => (
        <Seat
          key={seat}
          seatNumber={seat}
          isBooked={bookedSeats.includes(seat)}
          type={seat <= 40 ? "Fixed" : "Floater"}
          onClick={() => onSeatClick(seat)}
        />
      ))}
    </div>
  );
};

export default SeatGrid;