import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Event } from "../components/EventCard";

export default function EventEdit() {
  const params = useParams();
  const eventId = Number(params.id);
  const navigate = useNavigate();

  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [date, setEventDate] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
        try {
        const response = await fetch(`http://127.0.0.1:8000/api/events/${eventId}`);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        const data: Event = await response.json();
        setEvent(data);
        setEventDate(data.date);
        setTitle(data.title);
        setLocation(data.location);
        setNote(data.note);
        } catch (error) {
        console.error("Error fetching event:", error);
        setIsError(true);
        } finally {
        setIsLoading(false);
        }
    };

    fetchEvent();
    }, [eventId]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedEvent = {
        date,
        title,
        location,
        note,
    };

    try {
        const response = await fetch(`http://127.0.0.1:8000/api/events/${eventId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedEvent),
        });

        if (!response.ok) {
        throw new Error("Failed to update event");
        }

        console.log("Event updated successfully");


        navigate("/events");
    } catch (error) {
        console.error("Error updating event:", error);

    }
    };


  if (isLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (isError || !event) {
    return <div className="text-center py-8 text-red-500">Event not found.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Edit Event</h1>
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
          Save Changes
        </button>
      </form>
    </div>
  );
}
