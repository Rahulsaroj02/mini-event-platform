import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function EventDetails() {

  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(()=>{
    API.get(`/events/${id}`).then(res => setEvent(res.data));
  }, [id]);


  const rsvp = async () => {
    try {
      const { data } = await API.post(`/rsvp/${id}/join`);
      setMsg(data.msg);
    } catch (err) {
      setMsg(err.response.data.msg);
    }
  };

  const cancel = async () => {
    try {
      const { data } = await API.post(`/rsvp/${id}/leave`);
      setMsg(data.msg);
    } catch (err) {
      setMsg(err.response.data.msg);
    }
  };


  if (!event) return <h2>Loading...</h2>;

  return (
    <>
      <Navbar />
      <h2>{event.title}</h2>
      <p>{event.description}</p>
      <p>{event.location}</p>

      <p>{event.attendeesCount}/{event.capacity} attending</p>

      <button onClick={rsvp}>Join Event</button>
      <button onClick={cancel}>Leave Event</button>

      <p>{msg}</p>

    </>
  );
}
