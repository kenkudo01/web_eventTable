import { useEffect, useState } from "react";
import type { Event } from "../components/EventCard";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/events", {
          headers: {
            "Accept": "application/json",
          },
        });
        const data: Event[] = await response.json();
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (isLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const numEvents = events.length;

  const sortedDates = events
    .map((e) => new Date(e.date))
    .sort((a, b) => a.getTime() - b.getTime());

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-GB"); 
  };

  const earliestDate = sortedDates.length > 0 ? formatDate(sortedDates[0]) : "-";
  const latestDate = sortedDates.length > 0 ? formatDate(sortedDates[sortedDates.length - 1]) : "-";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6">Welcome to Event App</h1>
      <p className="mb-6 text-lg">
        This is an application to manage important events. You can add, edit, and view events.
      </p>

      <img
        src="/pic/image.png"
        alt="Event App Logo"
        className="w-48 h-48 object-cover mb-6 rounded mx-auto"
      />

      <p className="text-xl font-medium text-center">
        You have {numEvents} important events between {earliestDate} and {latestDate}.
      </p>
    </div>
  );
}
