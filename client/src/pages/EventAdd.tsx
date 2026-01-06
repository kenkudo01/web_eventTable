import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EventAdd() {
  const navigate = useNavigate();

  const [date, setEventDate] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newEvent = {
        date,
        title,
        location,
        note,
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/api/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json", 
        },
        body: JSON.stringify(newEvent),
        });


        if (!response.ok) {
        throw new Error("Failed to create event");
        }

        console.log("Event created successfully");

        navigate("/events");
    } catch (error) {
        console.error("Error creating event:", error);

    }
    };


  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Add New Event</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Date of the Event</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Note</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full border rounded px-3 py-2"
            rows={4}
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Save Event
        </button>
      </form>
    </div>
  );
}
