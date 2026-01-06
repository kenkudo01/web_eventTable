import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from "../components/card";

import { Link } from "react-router-dom";

export interface Event {
  id: number;
  date: string;
  title: string;
  location: string;
  note: string;
}

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
      <Card className="overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <CardTitle className="line-clamp-2 text-xl">
              {event.title}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-muted-foreground text-sm">
          <p className="mb-2">
            <strong>Date:</strong> {event.date}
          </p>
          <p className="mb-2">
            <strong>Location:</strong> {event.location}
          </p>
          <CardDescription className="line-clamp-3">{event.note}</CardDescription>
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground mt-auto">
          <Link
            to={`/edit/${event.id}`}
            className="text-blue-600 hover:text-blue-800 transition"
            onClick={(e) => e.stopPropagation()}
          >
            Edit
          </Link>
        </CardFooter>
      </Card>
    
  );
}
