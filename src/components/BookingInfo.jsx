import React from "react";

const BookingInfo = ({ bookedSeats }) => {
  return (
    <div className="info">
      <h3>Booked Seats</h3>
      <p>
        {bookedSeats.length === 0
          ? "No seats booked"
          : bookedSeats.join(", ")}
      </p>
    </div>
  );
};

export default BookingInfo;