"use client";

import { MobileShell } from "@/components/layout/MobileShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical } from "lucide-react";
import Link from "next/link";

const myEvents = [
  {
    id: 1,
    title: "Tournoi de basketball",
    date: "8 Juin 2025",
    location: "Nancy",
    attendees: 45,
    maxAttendees: 60,
    status: "published",
  },
  {
    id: 2,
    title: "Atelier de peinture",
    date: "15 Juin 2025",
    location: "Paris",
    attendees: 16,
    maxAttendees: 20,
    status: "published",
  },
  {
    id: 3,
    title: "Concert acoustique",
    date: "22 Juin 2025",
    location: "Metz",
    attendees: 0,
    maxAttendees: 100,
    status: "draft",
  },
];

export default function EventsPage() {
  return (
    <MobileShell>
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Mes événements</h1>
          <Button asChild size="icon" className="rounded-full">
            <Link href="/events/create">
              <Plus className="w-5 h-5" />
            </Link>
          </Button>
        </div>

        <div className="space-y-3">
          {myEvents.map((event) => (
            <Card key={event.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{event.title}</h3>
                    {event.status === "draft" ? (
                      <Badge variant="secondary" className="text-xs">
                        Brouillon
                      </Badge>
                    ) : (
                      <Badge className="text-xs bg-green-100 text-green-700">
                        Publié
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {event.date} • {event.location}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{event.attendees}</span>
                  <span className="text-muted-foreground">
                    /{event.maxAttendees} participants
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/events/${event.id}`}>Voir</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href={`/events/${event.id}/edit`}>Modifier</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MobileShell>
  );
}
