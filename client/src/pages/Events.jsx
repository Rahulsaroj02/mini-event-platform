import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";

export default function Events() {

  const [events, setEvents] = useState([]);

  useEffect(()=>{
    API.get("/events").then(res => setEvents(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <h2>Upcoming Events</h2>

      {events.map(event => (
        <EventCard key={event._id} event={event}/>
      ))}
    </>
  );
}
