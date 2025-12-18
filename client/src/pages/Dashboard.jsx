import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

export default function Dashboard() {

  const [title,setTitle] = useState("");
  const [desc,setDesc] = useState("");
  const [date,setDate] = useState("");
  const [location,setLocation] = useState("");
  const [capacity,setCapacity] = useState("");
  const [image,setImage] = useState(null);

  const submit = async (e)=>{
    e.preventDefault();

    const form = new FormData();
    form.append("title", title);
    form.append("description", desc);
    form.append("dateTime", date);
    form.append("location", location);
    form.append("capacity", capacity);
    form.append("image", image);

    await API.post("/events", form);

    alert("Event Created!");
  };

  return (
    <>
      <Navbar />

      <h2>Create Event</h2>

      <form onSubmit={submit}>

        <input
          placeholder="Title"
          onChange={e=>setTitle(e.target.value)}
        /><br />

        <textarea
          placeholder="Description"
          onChange={e=>setDesc(e.target.value)}
        /><br />

        <input
          type="datetime-local"
          onChange={e=>setDate(e.target.value)}
        /><br />

        <input
          placeholder="Location"
          onChange={e=>setLocation(e.target.value)}
        /><br />

        <input
          placeholder="Capacity"
          type="number"
          onChange={e=>setCapacity(e.target.value)}
        /><br />

        <input
          type="file"
          onChange={e=>setImage(e.target.files[0])}
        /><br />

        <button>Create</button>
      </form>
    </>
  );
}
