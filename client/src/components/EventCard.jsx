import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div
      style={{
        border:"1px solid gray",
        padding:"15px",
        margin:"10px"
      }}
    >
      <h3>{event.title}</h3>
      <p>{event.location}</p>
      <Link to={`/event/${event._id}`}>View Details</Link>
    </div>
  );
}
