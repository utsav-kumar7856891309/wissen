import React from "react";

const Seat = ({ seatNumber, isBooked, type, onClick }) => {
  return (
    <div
      className={`seat ${isBooked ? "booked" : ""}`}
      onClick={onClick}
    >
      <p>{seatNumber}</p>
      <small>{type}</small>
    </div>
  );
};

export default Seat;